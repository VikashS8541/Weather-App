import axios from "axios";

const API_KEY = "d2e419f14365415fbd0162842260204";

const weatherApi = async (city) =>{
    try {
        const res = await axios.get("https://api.weatherapi.com/v1/current.json",{
            params:{
                key:API_KEY,
                q:city,
            }
        })
        return res.data;

    } catch (error) {
        console.log("Error in the Api",error)
        if (error.response && error.response.data) {
            return error.response.data;
        } else {
            return {error: {message: "Unable to connect to weather service. Please check your internet connection."}};
        }
    }
}

export default weatherApi;