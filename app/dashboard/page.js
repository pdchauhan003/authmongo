
// import { cookies } from "next/headers";
// import { verifyToken } from "@/lib/jwt";

// function Dashboard(){
//     const token=cookies().get('token');
//     const user=verifyToken(token)?.value;
//     return(
//         <>
//             <div>
//                 <h1>Dashboard</h1>
//                 <div>   
//                     <h3>Email: {user.email}</h3> 
//                 </div>
//             </div>
//         </>
//     )
// }
// export default Dashboard;


// import { cookies } from "next/headers";
// import { verifyToken } from "@/lib/jwt";

// export const dynamic = 'force-dynamic';

// function Dashboard() {
//   const token = cookies().get('token')?.value;

//   if (!token) {
//     return <h2>Unauthorized</h2>;
//   }
//   const user = verifyToken(token);
//   return (
//     <div>
//       <h1>Dashboard</h1>
//       <h3>Email: {user.email}</h3>
//     </div>
//   );
// }
// export default Dashboard;


import { cookies } from "next/headers";
import { verifyToken } from "@/lib/jwt";

// Prevent Next.js from caching this page
export const dynamic = "force-dynamic";

function Dashboard() {

  // Read token from cookies
  const token = cookies().get("token")?.value;

  // If token missing (extra safety)
  if (!token) {
    return (
      <div>
        <h2>Unauthorized</h2>
        <p>Please login first.</p>
      </div>
    );
  }

  let user;

  try {
    // Verify JWT token
    user = verifyToken(token);
  } catch (error) {
    return (
      <div>
        <h2>Session Expired</h2>
        <p>Please login again.</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Dashboard</h1>

      <div>
        <h3>Email: {user.email}</h3>
      </div>

    </div>
  );
}

export default Dashboard;
