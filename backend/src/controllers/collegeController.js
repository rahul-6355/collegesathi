const prisma = require('../prisma');

exports.getColleges = async (req, res, next) => {
  try {
    const { search, location, maxFees, course, page = '1', limit = '10' } = req.query;
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const where = {};

    if (search) {
      where.name = { contains: search, mode: 'insensitive' };
    }
    
    if (location) {
      where.state = { contains: location, mode: 'insensitive' };
    }
    
    if (maxFees) {
      where.fees_per_year = { lte: parseInt(maxFees) };
    }

    if (course) {
      where.overview = { contains: course, mode: 'insensitive' };
    }

    const colleges = await prisma.college.findMany({
      where,
      include: {
        courses: true,
      },
      skip,
      take: limitNum,
      orderBy: {
        rating: 'desc',
      },
    });

    const total = await prisma.college.count({ where });

    res.json({
      success: true,
      data: colleges,
      pagination: {
        total,
        page: pageNum,
        pages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.getCollegeById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const college = await prisma.college.findUnique({
      where: { id },
      include: {
        courses: true,
        placements: {
          orderBy: { year: 'desc' }
        },
        reviews: {
          orderBy: { year: 'desc' }
        },
        cutoffs: true,
      }
    });

    if (!college) {
      return res.status(404).json({ success: false, message: 'College not found' });
    }

    res.json({ success: true, data: college });
  } catch (error) {
    next(error);
  }
};

exports.compareColleges = async (req, res, next) => {
  try {
    const { ids } = req.query;
    
    if (!ids || typeof ids !== 'string') {
      return res.status(400).json({ success: false, message: 'Please provide comma separated ids' });
    }

    const idArray = ids.split(',');

    if (idArray.length === 0) {
      return res.status(400).json({ success: false, message: 'Invalid ids provided' });
    }

    if (idArray.length > 3) {
      return res.status(400).json({ success: false, message: 'Can compare maximum 3 colleges' });
    }

    const colleges = await prisma.college.findMany({
      where: {
        id: { in: idArray }
      },
      include: {
        courses: true,
        placements: {
          orderBy: { year: 'desc' },
          take: 1
        }
      }
    });

    res.json({ success: true, data: colleges });
  } catch (error) {
    next(error);
  }
};
