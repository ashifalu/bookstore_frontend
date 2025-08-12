import { commonApi } from "./commonApi"
import { serverUrl } from "./serverUrl"

// register
 export const registerApi =async (reqBody)=>{
    return commonApi('POST',`${serverUrl}/register`,reqBody)
 } 

 export const loginApi = async (reqBody)=> {
    return commonApi('POST',`${serverUrl}/login`,reqBody)
 }

 export const googleLoginApi = async (reqBody)=>{
    return commonApi('POST',`${serverUrl}/google-login`,reqBody)

 }

//  to get home books
export const homeBookeApi =async()=>{
    return await commonApi('GET',`${serverUrl}/home-books`)
}

// to get all jobs
export const getAllJobsApi = async(searchKey)=> {
    return await commonApi('GET',`${serverUrl}/all-jobs?search=${searchKey}`)
}

//   ----------------users----------------------
 
export const addBookApi = async(reqBody,reqHeader) => {
    return await commonApi("POST",`${serverUrl}/add-book`,reqBody,reqHeader)
}

// to get all books - userside
export const getAllBooksApi = async(reqHeader,searchKey) => {
    return await commonApi("GET",`${serverUrl}/all-books-user?search=${searchKey}`,"",reqHeader)
}

// to viw a book
export const viewBookApi = async(id) => {
    return await commonApi("GET",`${serverUrl}/view-book/${id}`)
}

// api to get all user added books
export const addedBooksApi = async(reqHeader)=> {
    return await commonApi("GET",`${serverUrl}/all-added-books`,"",reqHeader)
}

// api to get all user purchased books
export const purchasedBooksApi = async(reqHeader)=> {
    return await commonApi("GET",`${serverUrl}/all-purchased-books`,"",reqHeader)
}
// to delete a book
export const deleteBookApi = async(id)=>{
    return await commonApi("DELETE",`${serverUrl}/delete-book/${id}`)
}
// add applicatin
export const addApplctnApi = async(reqBody,reqHeader) => {
    return await commonApi("POST",`${serverUrl}/add-application`,reqBody,reqHeader)
}

// ------------admin-----------
//  get all  books
export const allBooksAdminApi= async()=>{
    return await commonApi("GET",`${serverUrl}/all-books`)
}

// to approve book
export const approveBookApi =async(id) => {
    return await commonApi('PUT',`${serverUrl}/approve-book/${id}`)
}

// to  get all users
export const getAllUsersApi = async()=>{
    return await commonApi('GET',`${serverUrl}/all-users`)
}

// to add jods
export const addJobApi = async(reqBody)=> {
    return await commonApi("POST",`${serverUrl}/add-job`,reqBody)
}

// api to delete jod
export const deleteJobApi =async(id)=>{
    return await commonApi("DELETE",`${serverUrl}/delete-job/${id}`)
}

// api to get all applications
export const getAllApplctnsApi = async()=>{
    return await commonApi('GET',`${serverUrl}/all-applications`)
}

// api to edit profile
export const updateProfileApi = async(reqBody,reqHeader) => {
    return await commonApi('PUT',`${serverUrl}/update-profile`,reqBody,reqHeader)
}

// api to make payment
export const makePaymentApi = async(reqBody,reqHeader) => {
    return await commonApi('PUT',`${serverUrl}/make-payment`,reqBody,reqHeader)
}