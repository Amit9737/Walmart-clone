import React, { useState, useRef, useEffect } from "react";
import AdminNavigation from "./AdminNavigation";
import AdminFooter from "./AdminFooter";
import axios from "axios";
import { FaEdit, FaTrash, FaUserPlus } from "react-icons/fa";
import Swal from "sweetalert2";
import { useNavigate, useParams } from "react-router-dom";

export default function ManageProducts() {
  // Destructure Data
  const [data, setData] = useState([]);
  const productimage = useRef("");
  const productname = useRef("");
  const productdescription = useRef("");
  const productcategory = useRef("");
  const [selectedProductId, setSelectedProductId] = useState(null);
  const navigate=useNavigate();
  // Fetch Data
  useEffect(() => {
    axios
      .get(`http://localhost:5000/Products`)
      .then((response) => setData(response.data))
      .catch((error) => console.log("Error While Get Data", error));
  }, [data]); // empty dependency array

  // Delete Data
  const DeleteProduct = async (id) => {
    try {
      axios.delete(`http://localhost:5000/Products/${id}`).then(() => {
        Swal.fire("Good!", "User Deleted Successfully", "success");
      });
    } catch (error) {
      console.log("Error While Deleting User", error);
    }
  };

  // Add User
  const InsertProduct = async (e) => {
    e.preventDefault();
    var NewProduct = {
      productimage: productimage.current.value,
      productname: productname.current.value,
      productdescription: productdescription.current.value,
      productcategory: productcategory.current.value,
    };

    try {
      axios.post(`http://localhost:5000/Products`, NewProduct).then(() => {
        Swal.fire("Good!", "Product Added Successfully!", "success");
        axios
          .get(`http://localhost:5000/Products`)
          .then((res) => setData(res.data));
      });

      document.getElementById("RegisterDialog").style = "display:none;";
      e.target.reset();
    } catch (error) {
      console.log("Error", error);
    }
  };

  //Fetch Data to Edit User Form
  const EditProduct = (id) => {
    setSelectedProductId(id);
    axios.get(`http://localhost:5000/Product/${id}`).then((response) => {
      productimage.current.value = response.data.productimage;
      productname.current.value = response.data.productname;
      productdescription.current.value = response.data.productdescription;
      productcategory.current.value = response.data.productcategory;
    }),
      [id, data];
  };

  // Update Data From Edit User Form
  const UpdateProduct = (e) => {
    e.preventDefault();

    const updProduct = {
      productimage: productimage.current.value,
      productname: productname.current.value,
      productdescription: productdescription.current.value,
      productcategory: productcategory.current.value,
    };

    if (!selectedProductId) {
      console.error("No Product selected for update");
      return;
    }

    axios
      .put(`http://localhost:5000/Products/${selectedProductId}`, updProduct)
      .then(() => {
        Swal.fire("Good!", "User Updated Successfully", "success");
        document.getElementById("EditRegisterDialog").style = "display:none;";
      })
      .catch((err) => {
        console.error("Error updating user:", err);
      });
  };

  return (
    <>
      <AdminNavigation />
      {/* Content */}

      <div class="overflow-x-auto p-3 my-3">
        <div className="flex justify-between items-center p-3">
          <h1 className="text-4xl font-bold ">Product List</h1>
          <button command="show-modal" commandfor="RegisterDialog">
            <FaUserPlus className="inline-flex bg-green-600 text-5xl text-white p-3 rounded-md hover:bg-green-700" />
          </button>
        </div>
        <table class="min-w-full divide-y divide-blue-200 mx-auto text-xl font-bold border-2 border-blue-700">
          <thead class="bg-blue-700">
            <tr>
              <th class="px-5 py-2 text-center  font-semibold text-white uppercase tracking-wider">
                Product Image
              </th>
              <th class="px-5 py-2 text-center  font-semibold text-white uppercase tracking-wider">
                Product Name
              </th>
              <th class="px-5 py-2 text-center  font-semibold text-white uppercase tracking-wider">
                Product Description
              </th>
              <th class="px-5 py-2 text-center  font-semibold text-white uppercase tracking-wider">
                Product Category
              </th>
              <th class="px-5 py-2 text-center  font-semibold text-white uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>

          <tbody class="bg-white divide-y divide-blue-100">
            {data &&
              data.map((items) => {
                return (
                  <>
                    <tr class="hover:bg-blue-50" key={items._id || items.id}>
                      <td class="px-5 py-3 whitespace-nowrap text-md text-center text-blue-900">
                        <img
                          src={items.productimage}
                          alt=""
                          className="w-25 h-30 mx-auto"
                        />
                      </td>

                      <td class="px-5 py-3 whitespace-nowrap text-md text-center text-blue-900">
                        {items.productname}
                      </td>

                      <td class="px-5 py-3 whitespace-nowrap text-md text-center text-blue-900">
                        {items.productdescription}
                      </td>

                      <td class="px-5 py-3 whitespace-nowrap text-md text-center text-blue-900">
                        {items.productcategory}
                      </td>
                      <td className="px-5 py-3 whitespace-nowrap">
                        <button
                          type="button"
                          className="bg-green-600 text-xl text-white  p-2  rounded-md mx-1 hover:bg-green-700"
                          command="show-modal"
                          commandfor="EditRegisterDialog"
                          onClick={() => {
                            navigate('')
                          }}
                        >
                          <FaEdit></FaEdit>
                        </button>
                        <button
                          type="button"
                          className="bg-red-600 text-xl text-white  p-2  rounded-md mx-1 hover:bg-red-700"
                          onClick={() => {
                            DeleteProduct(items.id);
                          }}
                        >
                          <FaTrash></FaTrash>
                        </button>
                      </td>
                    </tr>
                  </>
                );
              })}
          </tbody>
        </table>
      </div>
      <AdminFooter />
      {/* ADD USER FROM ADMIN PANEL */}
      <el-dialog>
        <dialog
          id="RegisterDialog"
          aria-labelledby="dialog-title"
          className="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent"
        >
          <el-dialog-backdrop className="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"></el-dialog-backdrop>

          <div
            tabIndex="0"
            className="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0"
          >
            <el-dialog-panel className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl outline -outline-offset-1 outline-white/10 transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95 p-5">
              <form id="" onSubmit={InsertProduct}>
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
                  Add Product
                </h2>
                <div className="mb-4">
                  <label
                    htmlFor="productimage"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Product Image
                  </label>
                  <input
                    type="text"
                    id="productimage"
                    name="productimage"
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Product Image Url"
                    ref={productimage}
                  />
                </div>
                <div className="mb-4">
                  <label
                    htmlFor="productname"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Product Name
                  </label>
                  <input
                    type="text"
                    id="productname"
                    name="productname"
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Product Name"
                    ref={productname}
                  />
                </div>
                <div className="mb-4">
                  <label
                    htmlFor="productdescription"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Product Description
                  </label>
                  <textarea
                    id="productdescription"
                    name="productdescription"
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Product Description"
                    ref={productdescription}
                  />
                </div>
                <div className="mb-4">
                  <label
                    htmlFor="productcategory"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Product Category
                  </label>
                  <input
                    type="text"
                    id="productcategory"
                    name="productcategory"
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Product Category"
                    ref={productcategory}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                >
                  Submit
                </button>
              </form>
            </el-dialog-panel>
          </div>
        </dialog>
      </el-dialog>

      {/* Edit User Dialog */}
      <el-dialog>
        <dialog
          id="EditRegisterDialog"
          aria-labelledby="dialog-title"
          className="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent"
        >
          <el-dialog-backdrop className="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"></el-dialog-backdrop>

          <div
            tabIndex="0"
            className="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0"
          >
            <el-dialog-panel className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl outline -outline-offset-1 outline-white/10 transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95 p-5">
              <form id="editregisterForm" onSubmit={UpdateProduct}>
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
                  Edit Product
                </h2>
                <div className="mb-4">
                  <label
                    htmlFor="productimage"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Product Image
                  </label>
                  <input
                    type="text"
                    id="productimage"
                    name="productimage"
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Product Image Url"
                    ref={productimage}
                  />
                </div>
                <div className="mb-4">
                  <label
                    htmlFor="productname"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Product Name
                  </label>
                  <input
                    type="text"
                    id="productname"
                    name="productname"
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Product Name"
                    ref={productname}
                  />
                </div>
                <div className="mb-4">
                  <label
                    htmlFor="productdescription"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Product Description
                  </label>
                  <textarea
                    id="productdescription"
                    name="productdescription"
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Product Description"
                    ref={productdescription}
                  />
                </div>
                <div className="mb-4">
                  <label
                    htmlFor="productcategory"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Product Category
                  </label>
                  <input
                    type="text"
                    id="productcategory"
                    name="productcategory"
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Product Category"
                    ref={productcategory}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                >
                  Edit Product
                </button>
              </form>
            </el-dialog-panel>
          </div>
        </dialog>
      </el-dialog>
    </>
  );
}
