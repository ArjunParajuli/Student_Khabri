import type { Request, Response } from 'express';
import Lead from '../models/Lead';

// @desc    Get all leads with search, filter, sort, pagination
// @route   GET /api/leads
export const getLeads = async (req: Request, res: Response): Promise<void> => {
    try {
        const { search, status, sort, page = 1, limit = 10 } = req.query;

        const query: any = {};

        // Search (by name or email)
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } },
            ];
        }

        // Filter by status
        if (status) {
            query.status = status;
        }

        // Sorting
        let sortOptions: any = { createdAt: -1 }; // Default sort by newest
        if (sort) {
            const sortField = (sort as string).startsWith('-') ? (sort as string).substring(1) : sort;
            const sortOrder = (sort as string).startsWith('-') ? -1 : 1;
            sortOptions = { [sortField as string]: sortOrder };
        }

        // Pagination
        const pageNum = Number(page);
        const limitNum = Number(limit);
        const skip = (pageNum - 1) * limitNum;

        const leads = await Lead.find(query)
            .sort(sortOptions)
            .skip(skip)
            .limit(limitNum);

        const total = await Lead.countDocuments(query);

        res.json({
            leads,
            pagination: {
                page: pageNum,
                limit: limitNum,
                total,
                pages: Math.ceil(total / limitNum),
            },
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

// @desc    Get single lead
// @route   GET /api/leads/:id
export const getLeadById = async (req: Request, res: Response): Promise<void> => {
    try {
        const lead = await Lead.findById(req.params.id);
        if (!lead) {
            res.status(404).json({ message: 'Lead not found' });
            return;
        }
        res.json(lead);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
};

// @desc    Get analytics metrics
// @route   GET /api/analytics
export const getAnalytics = async (req: Request, res: Response) => {
    try {
        const totalLeads = await Lead.countDocuments();
        const convertedLeads = await Lead.countDocuments({ status: 'Converted' });

        const leadsByStage = await Lead.aggregate([
            { $group: { _id: "$status", count: { $sum: 1 } } }
        ]);

        // Format leadsByStage into a more frontend-friendly object if needed, or leave as is.
        // Array of { _id: 'Status', count: 10 } is fine for charts.

        res.json({
            totalLeads,
            convertedLeads,
            leadsByStage
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error });
    }
}
