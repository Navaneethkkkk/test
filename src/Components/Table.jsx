import React from 'react'

function Table() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Product List</h1>

      <table className="w-full border border-gray-300 rounded-lg overflow-hidden">
        <thead className="bg-gray-200 text-left">
          <tr>
            <th className="p-3 border">Product Name</th>
            <th className="p-3 border">Product ID</th>
            <th className="p-3 border">Price</th>
            <th className="p-3 border">Date</th>
            <th className="p-3 border">Quantity</th>
          </tr>
        </thead>
{/* 
        <tbody>
          {products.map((item, index) => (
            <tr key={index} className="hover:bg-gray-100">
              <td className="p-3 border">{item.name}</td>
              <td className="p-3 border">{item.id}</td>
              <td className="p-3 border">₹{item.price}</td>
              <td className="p-3 border">{item.date}</td>
              <td className="p-3 border">{item.qty}</td>
            </tr>
          ))}
        </tbody> */}
      </table>
    </div>
  );
}

export default Table
