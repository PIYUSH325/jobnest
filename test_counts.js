const mongoose = require('mongoose');
const Job = require('./backend/models/Job');

async function testCounts() {
    try {
        await mongoose.connect('mongodb://localhost:27017/jobnest');
        console.log('Connected to MongoDB');

        const counts = await Job.aggregate([
            { $match: { status: 'open' } },
            {
                $group: {
                    _id: '$category',
                    count: { $sum: 1 }
                }
            },
            {
                $project: {
                    category: '$_id',
                    count: 1,
                    _id: 0
                }
            },
            { $sort: { count: -1 } }
        ]);

        console.log('Category counts:', JSON.stringify(counts, null, 2));
        await mongoose.disconnect();
    } catch (error) {
        console.error('Error:', error);
        await mongoose.disconnect();
    }
}

testCounts();
