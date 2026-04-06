const Record = require('../records/record.model');

const getSummary = async () => {
  const result = await Record.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: '$type',
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
  ]);

  let totalIncome = 0;
  let totalExpenses = 0;
  let incomeCount = 0;
  let expenseCount = 0;

  result.forEach((item) => {
    if (item._id === 'income') {
      totalIncome = item.total;
      incomeCount = item.count;
    } else if (item._id === 'expense') {
      totalExpenses = item.total;
      expenseCount = item.count;
    }
  });

  return {
    totalIncome,
    totalExpenses,
    netBalance: totalIncome - totalExpenses,
    incomeCount,
    expenseCount,
    totalRecords: incomeCount + expenseCount,
  };
};

const getByCategory = async () => {
  const result = await Record.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: { category: '$category', type: '$type' },
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
    {
      $group: {
        _id: '$_id.category',
        breakdown: {
          $push: {
            type: '$_id.type',
            total: '$total',
            count: '$count',
          },
        },
        categoryTotal: { $sum: '$total' },
      },
    },
    { $sort: { categoryTotal: -1 } },
  ]);

  return result.map((item) => ({
    category: item._id,
    total: item.categoryTotal,
    breakdown: item.breakdown,
  }));
};

const getTrends = async () => {
  const result = await Record.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: {
          year: { $year: '$date' },
          month: { $month: '$date' },
          type: '$type',
        },
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
    {
      $group: {
        _id: { year: '$_id.year', month: '$_id.month' },
        data: {
          $push: {
            type: '$_id.type',
            total: '$total',
            count: '$count',
          },
        },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);

  return result.map((item) => {
    let income = 0;
    let expenses = 0;

    item.data.forEach((d) => {
      if (d.type === 'income') income = d.total;
      if (d.type === 'expense') expenses = d.total;
    });

    return {
      year: item._id.year,
      month: item._id.month,
      income,
      expenses,
      net: income - expenses,
    };
  });
};

const getRecentActivity = async () => {
  const records = await Record.find({ isDeleted: false })
    .populate('createdBy', 'name email')
    .sort({ createdAt: -1 })
    .limit(5);

  return records;
};

module.exports = { getSummary, getByCategory, getTrends, getRecentActivity };