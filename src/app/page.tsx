//home/landing page
// export default function Home() {
//   return (
//     <div>
//       <h1 className="text-3xl font-bold underline">Hello world!</h1>
//     </div>
//   );
// }

//temporarily putting dashboard here so it's viewable

import FriendNav from "@/components/FriendNav";

export default function Dashboard() {
  return (
    <div>
      <FriendNav />
      {/* <h1 className="text-3xl font-bold underline">Dashboard</h1> */}
    </div>
  );
}