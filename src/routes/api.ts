import express from 'express';
import usersRoutes from './users';
import teamsRoutes from './teams';
import playersRoutes from './players';
import matchesRoutes from './matches';
import newsRoutes from './news';
import commentsRoutes from './comments';

const router = express.Router();

router.use('/users', usersRoutes);
router.use('/teams', teamsRoutes);
router.use('/players', playersRoutes);
router.use('/matches', matchesRoutes);
router.use('/news', newsRoutes);
router.use('/comments', commentsRoutes);

export default router;
