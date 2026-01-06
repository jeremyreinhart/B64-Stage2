import { Response, Request } from "express";
import {prisma} from "../connection/client"

export const getBlog = async (req:Request,res:Response) => {
    try {
        const allBlog = await prisma.blog.findMany()
        res.status(200).json({
            message: "Get All Blog",
            data: allBlog
        })
    } catch (error) {
        res.status(500).json({error:"Failed to fetch data"})
    }
}

export const createBlog = async (req:Request,res:Response) => {
    const {title, content} = req.body
    try {
        const createBlog = await prisma.blog.create({
            data: {
                title,
                content,
            }
        })
        res.status(201).json({
            message: "Create Blog Success",
            data: createBlog
        })
    } catch (error) {
        res.status(500).json({error:"Failed to create product"})
    }
}
export const updateBlog = async (req:Request,res:Response) => {
    const id = Number(req.params.id)
    const {title,content} = req.body
    try {
        const updateBlog = await prisma.blog.update({
            where: {
                id,
            },
            data: {
                title,
                content,
            }
        })
        res.status(200).json({
            message: "Update Data Success",
            data: updateBlog
        })
    } catch (error) {
        
    } 
}
export const deleteBlog = async (req:Request,res:Response) => {
    const id = Number(req.params.id)
    try {
        const deleteBlog = await prisma.blog.delete({
            where: {
                id,
            }
        })
        res.status(200).json({
            message: "Data deleted successfully",
            data: deleteBlog
        })
    } catch (error) {
        res.status(500).json({message: `Blog with id ${id} not found`})
    }
}