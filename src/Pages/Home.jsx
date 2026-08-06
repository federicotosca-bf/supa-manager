import { supabase } from "../SupabaseClient" 
import { useState, useEffect } from "react"


export default function Home() {
    const [domains, setDomains] = useState([])
    const [projects, setProjects] = useState([])

    // useEffect(() => {
    //       async function fetchDomains() {
    //         const { data, error } = await supabase
    //           .from('domains')
    //           .select()
    //         if (!error && data) {
    //           setDomains(data);
    //         }
    //         else {
    //           <h1>FOCKER!</h1>
    //         }
    //       }
    //       fetchDomains();
    //     }, [])

    useEffect(() => {
        async function fetchProjects() {
            const {data, error} = await supabase
                .from('projects')
                .select()
            if (!error) {
                setProjects(data);
                console.log("Data retrieved: ", data)
            }
            else {
                console.log("Error: ",  error);
            }
        }
        fetchProjects();
    }, [])


    return (
        <>
            <div>
                <h1>Home</h1>
                <div className="">
                {projects.map(p => (
                    <p key={p.id}>{p.name}</p>
                ))}
                </div>
            </div>
        </>
    )
}