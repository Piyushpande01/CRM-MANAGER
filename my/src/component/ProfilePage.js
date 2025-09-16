import React, { useState } from "react";
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

export default function ProfilePage() {
  const [isOpenPersonal, setIsOpenPersonal] = useState(false);
  const [isOpenAddress, setIsOpenAddress] = useState(false);

  // Personal info state
  const [firstName, setFirstName] = useState("PIYUSH");
  const [lastName, setLastName] = useState("PANDEY");
  const [email, setEmail] = useState("randomuser@pimjo.com");
  const [phone, setPhone] = useState("+09 363 398 46");
  const [bio, setBio] = useState("Manager");

  // Address state
  const [country, setCountry] = useState("United States");
  const [cityState, setCityState] = useState("Arizona, United States.");
  const [postalCode, setPostalCode] = useState("ERT 2489");
  const [taxId, setTaxId] = useState("AS4568384");

  // save personal info
  const handleSavePersonal = () => {
    const personalData = { firstName, lastName, email, phone, bio };
    console.log("Saved Personal Data:", personalData);
    setIsOpenPersonal(false);
  };

  // save address info
  const handleSaveAddress = () => {
    const addressData = { country, cityState, postalCode, taxId };
    console.log("Saved Address Data:", addressData);
    setIsOpenAddress(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Profile Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img
            src="/new.JPG"
            alt="Profile"
            className="w-16 h-16 rounded-full object-cover"
          />
          <div>
            <h2 className="font-semibold text-lg text-gray-800">{firstName}</h2>
            <p className="text-sm text-gray-500">
              {bio.toUpperCase()} | DELHI, NEW DELHI.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100">
            <FaFacebookF size={14} />
          </button>
          <button className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100">
            <FaTwitter size={14} />
          </button>
          <button className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100">
            <FaLinkedinIn size={14} />
          </button>
          <button className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100">
            <FaInstagram size={14} />
          </button>
          <button
            onClick={() => setIsOpenPersonal(true)}
            className="flex items-center gap-1 px-3 py-1 rounded-md border border-gray-300 hover:bg-gray-50 text-sm text-gray-700"
          >
            <PencilSquareIcon className="w-4 h-4" /> Edit
          </button>
        </div>
      </div>

      {/* Personal Information */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800">Personal Information</h3>
          <button
            onClick={() => setIsOpenPersonal(true)}
            className="flex items-center gap-1 px-3 py-1 rounded-md border border-gray-300 hover:bg-gray-50 text-sm text-gray-700"
          >
            <PencilSquareIcon className="w-4 h-4" /> Edit
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 text-sm">
          <div>
            <p className="text-gray-500">First Name</p>
            <p className="font-medium text-gray-800">{firstName}</p>
          </div>
          <div>
            <p className="text-gray-500">Last Name</p>
            <p className="font-medium text-gray-800">{lastName}</p>
          </div>
          <div>
            <p className="text-gray-500">Email address</p>
            <p className="font-medium text-gray-800">{email}</p>
          </div>
          <div>
            <p className="text-gray-500">Phone</p>
            <p className="font-medium text-gray-800">{phone}</p>
          </div>
          <div className="md:col-span-2">
            <p className="text-gray-500">Bio</p>
            <p className="font-medium text-gray-800">{bio}</p>
          </div>
        </div>
      </div>

      {/* Address */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800">Address</h3>
          <button
            onClick={() => setIsOpenAddress(true)}
            className="flex items-center gap-1 px-3 py-1 rounded-md border border-gray-300 hover:bg-gray-50 text-sm text-gray-700"
          >
            <PencilSquareIcon className="w-4 h-4" /> Edit
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 text-sm">
          <div>
            <p className="text-gray-500">Country</p>
            <p className="font-medium text-gray-800">{country}</p>
          </div>
          <div>
            <p className="text-gray-500">City/State</p>
            <p className="font-medium text-gray-800">{cityState}</p>
          </div>
          <div>
            <p className="text-gray-500">Postal Code</p>
            <p className="font-medium text-gray-800">{postalCode}</p>
          </div>
          <div>
            <p className="text-gray-500">TAX ID</p>
            <p className="font-medium text-gray-800">{taxId}</p>
          </div>
        </div>
      </div>

      {/* Slide-in Form Drawer for Personal Info */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-lg bg-white shadow-lg z-50 transform transition-transform duration-300 ${
          isOpenPersonal ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 h-full overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Edit Personal Information</h2>
            <button
              onClick={() => setIsOpenPersonal(false)}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-6">
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-blue-200"
            />
            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-blue-200"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="col-span-2 w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-blue-200"
            />
            <input
              type="tel"
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="col-span-2 w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-blue-200"
            />
            <textarea
              placeholder="Bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="col-span-2 w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-blue-200"
            />
          </div>
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setIsOpenPersonal(false)}
              className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              onClick={handleSavePersonal}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>

      {/* Slide-in Form Drawer for Address */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-lg bg-white shadow-lg z-50 transform transition-transform duration-300 ${
          isOpenAddress ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 h-full overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Edit Address</h2>
            <button
              onClick={() => setIsOpenAddress(false)}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-6">
            <input
              type="text"
              placeholder="Country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="col-span-2 w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-blue-200"
            />
            <input
              type="text"
              placeholder="City/State"
              value={cityState}
              onChange={(e) => setCityState(e.target.value)}
              className="col-span-2 w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-blue-200"
            />
            <input
              type="text"
              placeholder="Postal Code"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-blue-200"
            />
            <input
              type="text"
              placeholder="TAX ID"
              value={taxId}
              onChange={(e) => setTaxId(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-blue-200"
            />
          </div>
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setIsOpenAddress(false)}
              className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveAddress}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>

      {/* Overlay for both */}
      {(isOpenPersonal || isOpenAddress) && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => {
            setIsOpenPersonal(false);
            setIsOpenAddress(false);
          }}
        />
      )}
    </div>
  );
}
