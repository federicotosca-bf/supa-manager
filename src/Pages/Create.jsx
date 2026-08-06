import { useEffect, useState } from "react"
import { supabase } from "../SupabaseClient";

export default function Create() {

    const [isEntering, setIsEntering] = useState(false)
    const [formData, setFormData] = useState({ domain: "", name: "" });
    const [isSending, setIsSending] = useState(false);
    const [domains, setDomains] = useState([])

    useEffect(() => {
      async function fetchDomains() {
        const { data, error } = await supabase
          .from('domains')
          .select()
        if (!error && data) {
          setDomains(data);
        }
        else {
          <h1>FOCKER!</h1>
        }
      }
      fetchDomains();
    }, [])

    useEffect(() => {
      if (!isSending) return;

      async function storeProject() {
        const { error } = await supabase
          .from('projects')
          .insert(formData)
          .select()
        if (error) {
          alert(`Sorry man: ${error.message}`);
        } else {
          alert("Project created!");
        }
        setIsSending(false);
      }
      storeProject();
    }, [isSending]);

    const onChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    return (
        <div>
          <h1>Nothing to display</h1>
          <button type="button" onClick={() => setIsEntering(!isEntering)}>Inserisci</button>
          {isEntering &&
          <form onSubmit={(e) => { e.preventDefault(); setIsSending(true); }}>
            <input name="name" type="text" value={formData.name} placeholder="Name" onChange={onChange} />
            <select name="domain" value={formData.domain} onChange={onChange}>
              <option value="">Select domain</option>
              {domains.map(domain => (
                <option key={domain.id} value={domain.id}>{domain.name}</option>
              ))}
            </select>
            <button type="submit">Invia</button>
          </form>
          }
        </div>
    )
}
