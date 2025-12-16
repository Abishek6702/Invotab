import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer } from 'recharts';

const orderData = [
  { month: 'Jan', Ordered: 3200, Delivered: 4000 },
  { month: 'Feb', Ordered: 2000, Delivered: 3700 },
  { month: 'Mar', Ordered: 2500, Delivered: 3500 },
  { month: 'Apr', Ordered: 1500, Delivered: 3900 },
  { month: 'May', Ordered: 2200, Delivered: 3600 },
];

export default function OrderSummaryChart() {
  return (
    <>
          <h2 className="font-medium mb-4 text-gray-600">Order Summary</h2>

    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={orderData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip
            contentStyle={{
              backgroundColor: "#f9fafb",
              borderRadius: "8px",
              border: "1px solid #e5e7eb",
              color: "#111827",
              fontSize: "14px",
            }}
           
          />
        <Legend />
        <Line type="monotone" dataKey="Ordered" stroke="#009ED8" strokeWidth={4} />
        <Line type="monotone" dataKey="Delivered" stroke="#0ACF83" strokeWidth={4} />
      </LineChart>
    </ResponsiveContainer>
    </>
  );
}
