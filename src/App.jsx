import { useState } from "react";

function App() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Ali Khan",
      email: "ali@gmail.com",
      status: "Active",
    },
    {
      id: 2,
      name: "Hammad",
      email: "hammad@gmail.com",
      status: "Active",
    },
    {
      id: 3,
      name: "Ahmed",
      email: "ahmed@gmail.com",
      status: "Pending",
    },
    {
      id: 4,
      name: "Usman",
      email: "usman@gmail.com",
      status: "Active",
    },
  ]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);

  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    status: "Active",
  });

  // Search + Filter
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || user.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Add User
  const handleAddUser = (e) => {
    e.preventDefault();

    if (!newUser.name || !newUser.email) return;

    const user = {
      id: Date.now(),
      name: newUser.name,
      email: newUser.email,
      status: newUser.status,
    };

    setUsers([...users, user]);

    setNewUser({
      name: "",
      email: "",
      status: "Active",
    });

    setShowModal(false);
  };

  // Delete User
  const handleDeleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  // Toggle Status
  const toggleStatus = (id) => {
    setUsers(
      users.map((user) =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === "Active" ? "Pending" : "Active",
            }
          : user
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-5 hidden md:block">
        <h1 className="text-2xl font-bold mb-8">
          MyDashboard
        </h1>

        <nav className="space-y-2">
          {["Dashboard", "Users", "Orders", "Products", "Settings"].map(
            (item) => (
              <button
                key={item}
                onClick={() => setActiveMenu(item)}
                className={`w-full text-left px-4 py-3 rounded-lg ${
                  activeMenu === item
                    ? "bg-blue-600"
                    : "hover:bg-gray-800"
                }`}
              >
                {item}
              </button>
            )
          )}
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1">

        {/* Navbar */}
        <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold">
              {activeMenu}
            </h2>

            <p className="text-sm text-gray-500">
              Manage your application
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-medium">Hammad</span>

            <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center">
              H
            </div>
          </div>
        </header>

        {/* Content */}
        <section className="p-6">

          {activeMenu === "Users" ? (

            <div>

              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

                <div>
                  <h1 className="text-2xl font-bold">
                    Users
                  </h1>

                  <p className="text-gray-500">
                    Manage all your users
                  </p>
                </div>

                <button
                  onClick={() => setShowModal(true)}
                  className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700"
                >
                  + Add User
                </button>

              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

                <div className="bg-white p-5 rounded-xl shadow-sm">
                  <p className="text-gray-500">
                    Total Users
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    {users.length}
                  </h2>
                </div>

                <div className="bg-white p-5 rounded-xl shadow-sm">
                  <p className="text-gray-500">
                    Active Users
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    {
                      users.filter(
                        (user) => user.status === "Active"
                      ).length
                    }
                  </h2>
                </div>

                <div className="bg-white p-5 rounded-xl shadow-sm">
                  <p className="text-gray-500">
                    Pending Users
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    {
                      users.filter(
                        (user) => user.status === "Pending"
                      ).length
                    }
                  </h2>
                </div>

              </div>

              {/* Search & Filter */}
              <div className="bg-white p-4 rounded-xl shadow-sm mb-6 flex flex-col sm:flex-row gap-3">

                <input
                  type="text"
                  placeholder="Search by name or email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="flex-1 border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                />

                <select
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value)
                  }
                  className="border border-gray-300 rounded-lg px-4 py-2"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                </select>

              </div>

              {/* Users Table */}
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">

                <div className="overflow-x-auto">

                  <table className="w-full text-left">

                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-5 py-4">
                          Name
                        </th>

                        <th className="px-5 py-4">
                          Email
                        </th>

                        <th className="px-5 py-4">
                          Status
                        </th>

                        <th className="px-5 py-4">
                          Actions
                        </th>
                      </tr>
                    </thead>

                    <tbody>

                      {filteredUsers.length > 0 ? (

                        filteredUsers.map((user) => (

                          <tr
                            key={user.id}
                            className="border-t hover:bg-gray-50"
                          >

                            <td className="px-5 py-4 font-medium">
                              {user.name}
                            </td>

                            <td className="px-5 py-4 text-gray-500">
                              {user.email}
                            </td>

                            <td className="px-5 py-4">

                              <button
                                onClick={() =>
                                  toggleStatus(user.id)
                                }
                                className={`px-3 py-1 rounded-full text-sm ${
                                  user.status === "Active"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-yellow-100 text-yellow-700"
                                }`}
                              >
                                {user.status}
                              </button>

                            </td>

                            <td className="px-5 py-4">

                              <button
                                onClick={() =>
                                  handleDeleteUser(user.id)
                                }
                                className="text-red-600 hover:text-red-800"
                              >
                                Delete
                              </button>

                            </td>

                          </tr>

                        ))

                      ) : (

                        <tr>
                          <td
                            colSpan="4"
                            className="text-center py-10 text-gray-500"
                          >
                            No users found
                          </td>
                        </tr>

                      )}

                    </tbody>

                  </table>

                </div>

              </div>

            </div>

          ) : (

            <div className="bg-white p-10 rounded-xl shadow-sm">
              <h1 className="text-2xl font-bold">
                {activeMenu}
              </h1>

              <p className="text-gray-500 mt-2">
                This page is coming soon.
              </p>
            </div>

          )}

        </section>

      </main>

      {/* Add User Modal */}
      {showModal && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white rounded-xl w-full max-w-md p-6">

            <div className="flex justify-between items-center mb-5">

              <h2 className="text-xl font-bold">
                Add New User
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 text-xl"
              >
                ✕
              </button>

            </div>

            <form
              onSubmit={handleAddUser}
              className="space-y-4"
            >

              <div>
                <label className="block text-sm font-medium mb-1">
                  Name
                </label>

                <input
                  type="text"
                  value={newUser.name}
                  onChange={(e) =>
                    setNewUser({
                      ...newUser,
                      name: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg px-4 py-2"
                  placeholder="Enter name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Email
                </label>

                <input
                  type="email"
                  value={newUser.email}
                  onChange={(e) =>
                    setNewUser({
                      ...newUser,
                      email: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg px-4 py-2"
                  placeholder="Enter email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Status
                </label>

                <select
                  value={newUser.status}
                  onChange={(e) =>
                    setNewUser({
                      ...newUser,
                      status: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg px-4 py-2"
                >
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700"
              >
                Add User
              </button>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;