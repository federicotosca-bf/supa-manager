


export function List(todos) {
    const [toggled, setToggled] = React.useState(null)
    return (
        <>
            <table>
                <thead>
                    <th>To do</th>
                    <th>Deadline</th>
                    <th>Done</th>
                </thead>
                <tobdy>
                    {{todos.forEach(
                        <tr>
                            
                        </tr>
                    )}}

                </tobdy>
            </table>
        </>
    )
}