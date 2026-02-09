const express = require('express');
const router = express.Router();
const { getPool } = require('../config/database');

router.get('/', async (req, res) => {
  try {
    const { 
      category, 
      state, 
      status, 
      search, 
      limit = 50, 
      offset = 0,
      featured 
    } = req.query;

    let query = 'SELECT * FROM jobs WHERE 1=1';
    const params = [];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    if (state) {
      query += ' AND state = ?';
      params.push(state);
    }

    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    if (featured === 'true') {
      query += ' AND is_featured = TRUE';
    }

    if (search) {
      query += ' AND (title LIKE ? OR organization LIKE ? OR department LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const pool = getPool();
    const [jobs] = await pool.query(query, params);

    res.json({ jobs, total: jobs.length });
  } catch (error) {
    console.error('Fetch jobs error:', error);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
});

router.get('/stats', async (req, res) => {
  try {
    const pool = getPool();
    
    const [totalJobs] = await pool.query('SELECT COUNT(*) as count FROM jobs');
    const [upcomingJobs] = await pool.query('SELECT COUNT(*) as count FROM jobs WHERE status = "upcoming"');
    const [ongoingJobs] = await pool.query('SELECT COUNT(*) as count FROM jobs WHERE status = "ongoing"');
    const [results] = await pool.query('SELECT COUNT(*) as count FROM jobs WHERE status = "result_declared"');
    const [totalViews] = await pool.query('SELECT SUM(views) as total FROM jobs');
    const [totalClicks] = await pool.query('SELECT SUM(clicks) as total FROM jobs');

    res.json({
      totalJobs: totalJobs[0].count,
      upcomingJobs: upcomingJobs[0].count,
      ongoingJobs: ongoingJobs[0].count,
      results: results[0].count,
      totalViews: totalViews[0].total || 0,
      totalClicks: totalClicks[0].total || 0
    });
  } catch (error) {
    console.error('Fetch stats error:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const pool = getPool();
    
    await pool.query('UPDATE jobs SET views = views + 1 WHERE id = ?', [id]);
    
    const [jobs] = await pool.query('SELECT * FROM jobs WHERE id = ?', [id]);

    if (jobs.length === 0) {
      return res.status(404).json({ error: 'Job not found' });
    }

    res.json(jobs[0]);
  } catch (error) {
    console.error('Fetch job error:', error);
    res.status(500).json({ error: 'Failed to fetch job details' });
  }
});

router.post('/:id/click', async (req, res) => {
  try {
    const { id } = req.params;
    const pool = getPool();
    
    await pool.query('UPDATE jobs SET clicks = clicks + 1 WHERE id = ?', [id]);
    
    res.json({ message: 'Click recorded' });
  } catch (error) {
    console.error('Record click error:', error);
    res.status(500).json({ error: 'Failed to record click' });
  }
});

module.exports = router;