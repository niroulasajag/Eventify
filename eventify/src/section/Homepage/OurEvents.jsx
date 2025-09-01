import React, { useEffect, useState } from "react";
import api from "../../utils/api";
import { FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import CompletedEvents from "./CompletedEvents";
import { useNavigate } from "react-router-dom";
export default function OurEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const eventsPerPage = 15;
 const token=localStorage.getItem("token"); 
 const navigate=useNavigate()

  useEffect(() => {
    async function fetchEvents() {
      try {
        setLoading(true);
        const response = await api.get("/events/");

        // ✅ Filter: only approved events
        const approvedEvents = (response.data || []).filter(
          (event) =>
            event.status === "approved" &&
            event.approved_by_name &&
            event.approved_by_name.trim() !== ""
        );

        setEvents(approvedEvents);
      } catch (err) {
        console.error("Error fetching events:", err);
        setError("Failed to load events.");
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  // Pagination
  const indexOfLastEvent = currentPage * eventsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
  const currentEvents = events.slice(indexOfFirstEvent, indexOfLastEvent);
  const totalPages = Math.ceil(events.length / eventsPerPage);

  return (
    <>
    {!token && navigate("/login")}
   {
    token && <>
 <CompletedEvents />
  <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-6">Approved Events</h1>

      {loading && <p className="text-center">Loading events...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}
      {!loading && events.length === 0 && (
        <p className="text-center text-gray-500">No approved events available.</p>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentEvents.map((event) => (
          <div
            key={event.id}
            className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold text-blue-600">
              {event.title}
            </h2>
            <p className="text-gray-700 text-sm mt-1">
              {event.description || "No description available"}
            </p>

            <div className="flex items-center text-gray-500 text-sm mt-2">
              <FaCalendarAlt className="mr-2" />
              {new Date(event.start_date).toLocaleString()} →{" "}
              {new Date(event.end_date).toLocaleString()}
            </div>

            <div className="flex items-center text-gray-500 text-sm mt-1">
              <FaMapMarkerAlt className="mr-2" />
              {event.venue || "TBD"}
            </div>

            {/* Status always approved now */}
            <p className="mt-2">
              <span className="font-semibold">Status:</span>{" "}
              <span className="px-2 py-1 text-xs rounded bg-green-100 text-green-600">
                Approved
              </span>
            </p>

            {/* Approved By */}
            <p className="mt-1 text-sm text-gray-600">
              <span className="font-semibold">Approved By:</span>{" "}
              {event.approved_by_name}
            </p>

            {event.qr_code && (
              <img
                src={event.qr_code}
                alt="QR Code"
                className="mt-3 w-24 h-24 object-contain"
              />
            )}
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-6 space-x-2">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-4 py-2 rounded ${
                currentPage === i + 1
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
    </>
   }
   
   
  
    
     </>
  );

}
