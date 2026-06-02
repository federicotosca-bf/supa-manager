export function BaseLayout(props) {
    return (
        <>
            {/* <Navbar /> */}
            <div className="w-full h-[80vh] border rounded-md flex wrap items-center justify-center gap-8 p-12">
                {{props}}
            </div>
        </>
    )
}