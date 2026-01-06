import { Response, Request } from "express";
import {prisma} from "../connection/client"

export const getUser = async (req:Request, res:Response) => {
    try {
        const user = await prisma.users.findMany()
        res.status(200).json({
            message: "Get All user",
            data: user
        })
    } catch (error) {
        res.status(500).json({error:"Failed to fetch data"})
    }
}



export const createUser = async (req:Request, res:Response) => {
    const {name, email, productId} = req.body
    try {
        const addUser = await prisma.users.create({
            data: {
                name,
                email,
                productId: parseInt(productId)
            }
        })
        res.status(201).json({
            message: "Create data success",
            data: addUser
        })
    } catch (error) {
        res.status(500).json({error:"Failed to create user"})
    }
}
export const updateUser = async (req:Request, res:Response) => {
    const id = Number(req.params.id)
    const {name,email,productId} = req.body
    try {
        const editUser = await prisma.users.update({
            where:{
                id,
            },
            data: {
                name,
                email,
                productId:parseInt(productId)
            }
        })
        res.status(200).json({
            message: "Update Data Success",
            data: editUser
        })
    } catch (error) {
        res.status(500).json({
            message: "Failed to Update user"
        })
    }
}
export const deleteUser = async (req:Request, res:Response) => {
    const id = Number(req.params.id)
    try {
        const deleteUser = await prisma.users.delete({
            where: {
                id,
            }
        })
        res.status(200).json({
            message: "Data deleted successfully",
            data: deleteUser
        })
    } catch (error) {
        res.status(500).json({message: `User with id ${id} not found`})
    }
}