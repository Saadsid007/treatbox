import TeamMember from '../models/TeamMember.js';

// @desc    Fetch all team members
// @route   GET /api/about/team
export const getTeamMembers = async (req, res) => {
  try {
    const members = await TeamMember.find({}).sort({ order: 'asc' });
    res.json(members);
  } catch (error) {
    console.error('Error fetching team members:', error);
    res.status(500).json({ message: 'Failed to fetch team members.' });
  }
};
