// //import { json } from "stream/consumers";
// async function getData() {

//             const response= await fetch("https://snowtooth-api-rest.fly.dev");
//             return response.json();

//     }

// export default async function Page() 
// {
//      const data = await getData();
//     return (
       
//         <main>
//             <h1>List Status Page</h1>
//             {/* <div>{JSON.stringify(data)}</div> */}
//             <div>
//                 <table>
//                     <th>
//                         <tr>
//                             <th>Lift Name</th>
//                             <th>Current Status</th>
//                         </tr>
//                     </th>
//                 </table>
//                 <tbody>
//                    { 
//                    data.map((lift) => (
                   
// <tr key={lift.id}>
//     <td>
//         {lift.name}
//     </td>
//         <td>
//         {lift.status}
//     </td>
// </tr>))}
//     </tbody>
//             </div>
//         </main>
//         )} 
// Page.js
// import { json } from "stream/consumers"; // This line remains commented out

import * as styles from './design.css'; // Import the CSS module

async function getData() {
            const response= await fetch("https://snowtooth-api-rest.fly.dev");
            return response.json();
    }

export default async function Page() 
{
     const data = await getData();

    // Helper function to get the correct CSS class for lift status
    const getStatusClassName = (status) => {
        switch (status.toLowerCase()) {
            case 'open':
                return styles.statusOpen;
            case 'closed':
                return styles.statusClosed;
            case 'hold':
                return styles.statusHold;
            default:
                return '';
        }
    };
    
    return (
       
        <main className={styles.mainContainer}>
            <h1>List Status Page</h1>
            <div className={styles.tableContainer}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Lift Name</th>
                            <th>Current Status</th>
                        </tr>
                    </thead>
                    <tbody>
                   { 
                   data.map((lift) => (
<tr key={lift.id}>
    <td>
        {lift.name}
    </td>
        <td className={getStatusClassName(lift.status)}> {/* Apply status specific styles */}
        {lift.status}
    </td>
</tr>))}
    </tbody>
                </table> {/* Table structure was slightly incorrect in original, fixed here */}
            </div>
        </main>
        )}
