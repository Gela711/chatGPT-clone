import {
    createConversationService, getRecentConversationRows
} from "../service/chatService.js";



export const createConversationController = async (req, res) =>{

    try{
        const {question} = req.body

        const result = await createConversationService(question);
        res.status(201).json({
success: true,
message: 'Conversation posted successfully',
data: result,
});
        } catch(error){
            throw error;
        }
    
};
export const getConversationController = async (req, res) => {
    try {
        const result = await getRecentConversationRows(100);//???
        // The number 100 is passed as an argument to the function. It tells the database service to retrieve up to 100 message records.
        res.status(200).json({
            // The backend sends the retrieved records back to React.
            success: true,
            message: 'Conversations fetched successfully',
            data: result,
        });
    } catch (error) {
        throw error;
    }
};
// export const getConversationController = async (req, res) => {
//     try{
//         const result =await getRecentConversationRows(100);
//     }
// };