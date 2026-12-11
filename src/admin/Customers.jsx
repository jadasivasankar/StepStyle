
import { motion } from 'framer-motion';
import { useStore, money } from '../context/StoreContext.jsx';

export default function Customers() {
  const { users, orders } = useStore();

  return (
    <div className="stat-card p-0">
      <div className="table-responsive">
        <table className="table align-middle mb-0">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Joined</th>
              <th>Orders</th>
              <th>Spent</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => {
              const customerOrders = orders.filter(
                order =>
                  order.email === user.email &&
                  order.status !== 'Cancelled'
              );

              const totalSpent = customerOrders.reduce(
                (sum, order) => sum + order.total,
                0
              );

              return (
                <motion.tr
                  key={user.email}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <td>{user.name}</td>

                  <td>{user.email}</td>

                  <td className="small">
                    {new Date(user.joined).toLocaleDateString('en-IN')}
                  </td>

                  <td>{customerOrders.length}</td>

                  <td>{money(totalSpent)}</td>
                </motion.tr>
              );
            })}

            {!users.length && (
              <tr>
                <td
                  colSpan="5"
                  className="text-center text-muted py-4"
                >
                  No registered customers yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
