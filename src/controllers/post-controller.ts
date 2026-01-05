import { Request, Response } from "express";
import { posts, Post } from "../models/post-model";

export const getPost = (req:Request, res:Response) => {
    res.json({
        message:"All Data",
        data: posts
    })
}

export const createPost = (req:Request, res:Response) => {
    const {title, content} = req.body

    const newPost = {
        id: posts.length + 1,
        title,
        content,
    }

    posts.push(newPost);
    res.status(201).json({
        message:"Add Post Success",
        data: newPost
    })
}

export const editPost = (req:Request, res:Response) => {
    const id = Number (req.params.id)
    const {title, content} = req.body

    const post = posts.find(post => post.id === id)

    if(!post) {
       return res.status(404).json({message: "Data not found"})
    }

    post.title = title
    post.content = content

    res.status(200).json({
        message: "Update Success",
        data: post
    })
}

export const deletePost = (req: Request, res: Response) => {
    const id = Number(req.params.id)

    const index = posts.findIndex(post => post.id === id)

    if (index === -1) {
        return res.status(404).json({ message: "Data not found" })
    }

    posts.splice(index, 1)

    res.status(200).json({ message: "Delete Success" })
}
