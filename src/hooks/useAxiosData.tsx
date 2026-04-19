import axios from "axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../constants.ts/constants";
import { useDispatch } from "react-redux";
import { getLeads } from "../features/leads/lead-slice";


const useAxiosData = (url: string) => {
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState({ status: false, errorInfo: "" });
  const dispatch=useDispatch();
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await axios.get(BASE_URL + url);
        if (response) {
          dispatch(getLeads(response.data));
        }
      } catch (error: any) {
        setError({ status: true, errorInfo: error?.message });
        console.log("Error fetching data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [url]);

  return { isLoading, error };
};

export default useAxiosData;
