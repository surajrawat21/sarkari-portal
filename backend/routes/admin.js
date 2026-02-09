const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { getPool } = require('../config/database');
const { sendNewJobNotification } = require('../utils/emailService');

router.use(authMiddleware);

router.post('/jobs', async (req, res) => {
  try {
    const jobData = req.body;
    
    const requiredFields = ['title', 'organization', 'apply_url', 'category', 'status'];
    for (const field of requiredFields) {
      if (!jobData[field]) {
        return res.status(400).json({ error: `${field} is required` });
      }
    }

    const pool = getPool();
    const [result] = await pool.query(
      `INSERT INTO jobs (
        title, organization, post_name, total_vacancies, category, state,
        department, eligibility, age_limit, application_start_date,
        application_end_date, exam_date, application_fee, selection_process,
        official_notification_url, apply_url, result_url, admit_card_url,
        status, is_featured
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        jobData.title, jobData.organization, jobData.post_name,
        jobData.total_vacancies, jobData.category, jobData.state,
        jobData.department, jobData.eligibility, jobData.age_limit,
        jobData.application_start_date, jobData.application_end_date,
        jobData.exam_date, jobData.application_fee, jobData.selection_process,
        jobData.official_notification_url, jobData.apply_url,
        jobData.result_url, jobData.admit_card_url, jobData.status,
        jobData.is_featured || false
      ]
    );

    try {
      await sendNewJobNotification({
        id: result.insertId,
        ...jobData
      });
    } catch (emailError) {
      console.error('Email notification failed:', emailError);
    }

    res.status(201).json({ 
      message: 'Job created successfully', 
      id: result.insertId 
    });
  } catch (error) {
    console.error('Create job error:', error);
    res.status(500).json({ error: 'Failed to create job' });
  }
});

router.put('/jobs/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const jobData = req.body;

    const pool = getPool();
    const [existing] = await pool.query('SELECT * FROM jobs WHERE id = ?', [id]);
    
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Job not found' });
    }

    await pool.query(
      `UPDATE jobs SET 
        title = ?, organization = ?, post_name = ?, total_vacancies = ?,
        category = ?, state = ?, department = ?, eligibility = ?, age_limit = ?,
        application_start_date = ?, application_end_date = ?, exam_date = ?,
        application_fee = ?, selection_process = ?, official_notification_url = ?,
        apply_url = ?, result_url = ?, admit_card_url = ?, status = ?, is_featured = ?
      WHERE id = ?`,
      [
        jobData.title, jobData.organization, jobData.post_name,
        jobData.total_vacancies, jobData.category, jobData.state,
        jobData.department, jobData.eligibility, jobData.age_limit,
        jobData.application_start_date, jobData.application_end_date,
        jobData.exam_date, jobData.application_fee, jobData.selection_process,
        jobData.official_notification_url, jobData.apply_url,
        jobData.result_url, jobData.admit_card_url, jobData.status,
        jobData.is_featured || false, id
      ]
    );

    res.json({ message: 'Job updated successfully' });
  } catch (error) {
    console.error('Update job error:', error);
    res.status(500).json({ error: 'Failed to update job' });
  }
});

router.delete('/jobs/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const pool = getPool();
    
    await pool.query('DELETE FROM jobs WHERE id = ?', [id]);
    
    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    console.error('Delete job error:', error);
    res.status(500).json({ error: 'Failed to delete job' });
  }
});

router.get('/subscribers', async (req, res) => {
  try {
    const pool = getPool();
    const [subscribers] = await pool.query('SELECT * FROM email_subscribers ORDER BY created_at DESC');
    
    res.json({ subscribers });
  } catch (error) {
    console.error('Fetch subscribers error:', error);
    res.status(500).json({ error: 'Failed to fetch subscribers' });
  }
});

module.exports = router;