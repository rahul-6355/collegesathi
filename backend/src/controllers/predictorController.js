const prisma = require('../prisma');

exports.predictColleges = async (req, res, next) => {
  try {
    const { exam, category, rank } = req.query;

    if (!exam || !category || !rank) {
      return res.status(400).json({ success: false, message: 'Missing required parameters: exam, category, rank' });
    }

    const rankNum = parseInt(rank);

    if (isNaN(rankNum) || rankNum <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid rank provided' });
    }

    const eligibleCutoffs = await prisma.cutoff.findMany({
      where: {
        exam: { equals: exam, mode: 'insensitive' },
        category: { equals: category, mode: 'insensitive' },
        cutoff_rank: { gte: rankNum }
      },
      include: {
        college: true
      },
      orderBy: {
        cutoff_rank: 'asc'
      }
    });

    const results = eligibleCutoffs.map(cutoff => ({
      college: cutoff.college,
      cutoff_rank: cutoff.cutoff_rank
    }));

    res.json({
      success: true,
      data: results
    });

  } catch (error) {
    next(error);
  }
};
