import { Link } from "react-router-dom"
import Router from "../MainRouter"
import "../App.css"

export default function BaseLayout() {
    return (
        <div className="flex w-full m-4 p-8">
            <aside className="w-[20vw] h-auto bg-grey-80 text-white p-8">
                <nav >
                    <Link to="/">Home</Link>
                    <Link to="/create">Create Project</Link>
                    <Link to="/actions">Actions</Link>
                </nav>
            </aside>
            <main className="w-[80vw]">
                <h2>LAYOUT</h2>
                <div className="w-full h-[80vh] border rounded-md flex flex-wrap items-center justify-center gap-8 p-12">
                    <Router />
                </div>
            </main>
        </div>
    )
}
