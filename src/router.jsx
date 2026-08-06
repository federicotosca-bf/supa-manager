// import {
//   createBrowserRouter,
//   RouterProvider,
// } from "react-router";
// import { createRoot } from "react-dom/client";
// import {Actions} from "./Components/Actions";

// let router = createBrowserRouter([
//   {
//     path: "/",
//     Component: Root,
//     children: [
//       {
//         path: "shows/:showId",
//         Component: Show,
//         loader: ({ request, params }) =>
//           fetch(`/api/show/${params.showId}.json`, {
//             signal: request.signal,
//           }),
//       },
//       {
//         path: "/actions",
//         Component: Actions,
//         loader: ({ request, params }) =>
//           fetch(`/api/show/${params.showId}.json`, {
//             signal: request.signal,
//           }),
//       },
//     ],
//   },
// ]);

// export function PublicRouter() {

//     return <RouterProvider router={router} />

// }
