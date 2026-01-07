import { Request, Response } from "express";
import { prisma } from "../prisma/client";

export const getPost = async (req: Request, res: Response) => {
  const limit = Number(req.query.limit) || 10;
  const offset = Number(req.query.offset) || 0;
  const categoryName = req.query.category as string;
  try {
    const post = await prisma.post.findMany({
      where: categoryName ? { category: { category: categoryName } } : {},
      include: {
        category: true,
        comments: true,
      },
      take: limit,
      skip: offset,
    });

    res.status(200).json({
      message: categoryName
        ? `Filtering data by ${categoryName}`
        : "Get All Posts",
      data: post,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch data" });
  }
};

export const getCommentsByPost = async (req: Request, res: Response) => {
  try {
    const postId = Number(req.params.id);

    if (!postId || isNaN(postId)) {
      return res.status(400).json({ message: "Invalid post ID" });
    }

    const limit = Number(req.query.limit) || 2;
    const offset = Number(req.query.offset) || 0;

    const comments = await prisma.comment.findMany({
      where: { postId },
      take: limit,
      skip: offset,
      orderBy: { id: "asc" },
    });

    const totalComments = await prisma.comment.count({
      where: { postId },
    });

    if (comments.length === 0) {
      return res.status(200).json({
        message: `No data on id: ${postId}`,
      });
    }
    res.status(200).json({
      message: `Data Comments from id: ${postId}`,
      data: comments,
      total: totalComments,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch comments" });
  }
};

type PostWithCategory = {
  id: number;
  title: string;
  categoryId: number | null;
  category?: { category: string } | null;
};

type CommentGroup = {
  postId: number;
  _count: { id: number };
};

export const getCommentsSummary = async (req: Request, res: Response) => {
  try {
    const limit: number = Number(req.query.limit) || 10;
    const offset: number = Number(req.query.offset) || 0;
    const minComments: number = req.query.minComments
      ? Number(req.query.minComments)
      : 10;

    const allGroups = await prisma.comment.groupBy({
      by: ["postId"],
      _count: { id: true },
      orderBy: { _count: { id: "desc" } },
    });

    const filteredGroups = allGroups.filter(
      (g: { postId: number; _count: { id: number } }) =>
        g._count.id > minComments
    );

    const totalFiltered: number = filteredGroups.length;

    const paginatedGroups = filteredGroups.slice(offset, offset + limit);

    const postIds: number[] = paginatedGroups.map(
      (g: { postId: number; _count: { id: number } }) => g.postId
    );

    let summaryWithPost: Array<{
      postId: number;
      title: string | null;
      categoryId: number | null;
      categoryName: string | null;
      commentCount: number;
    }> = [];

    if (postIds.length > 0) {
      const posts: PostWithCategory[] = await prisma.post.findMany({
        where: { id: { in: postIds } },
        select: {
          id: true,
          title: true,
          categoryId: true,
          category: { select: { category: true } },
        },
      });

      summaryWithPost = paginatedGroups.map(
        (item: { postId: number; _count: { id: number } }) => {
          const post: PostWithCategory | undefined = posts.find(
            (p: PostWithCategory) => p.id === item.postId
          );
          return {
            postId: item.postId,
            title: post?.title || "Unknown Title",
            categoryId: post?.categoryId || null,
            categoryName: post?.category?.category || null,
            commentCount: item._count.id,
          };
        }
      );
    }

    res.status(200).json({
      message: "Number of comments on each post",
      data: summaryWithPost,
      total: totalFiltered,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch summary" });
  }
};
