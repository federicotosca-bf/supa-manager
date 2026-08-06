import { createBrowserRouter, RouterProvider, Link, useNavigate } from "react-router";
import {supabase} from "../SupabaseClient";
import {useState, useEffect} from "react";

export default function Actions() {

    const [actions, setActions] = useState([]);

    useEffect(() => {
        async function fetchActions() {
            const { data, error } = await supabase.from('actions').select();
            if (!error && data) {
                setActions(data);
            }
        }
        fetchActions();
    }, []);

    return (
        <>
            <h1>Actions</h1>
            <ul>
                {actions.map(action =>
                <>
                    <li>{action['id']}</li>
                    <li>{action['name']}</li>
                </>
                )}
            </ul>
        
        </>
    )
}