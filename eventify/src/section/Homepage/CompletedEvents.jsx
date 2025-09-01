import React, { useState, useEffect } from "react";
import api from "../../utils/api";
import { FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function CompletedEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const eventsPerPage = 10;

  // Fetch completed events data on component mount
  useEffect(() => {
    async function fetchEvents() {
      try {
        setLoading(true);
        setError("");
        const response = await api.get("/events/completed/");  // Make GET request to /events/completed/
        
        // Only set events if the response is successful
        setEvents(response.data);  // Assuming the response data contains the events list
      } catch (err) {
        console.error("Error fetching events:", err);
        setError("Failed to load events.");
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []); // Empty array ensures this runs only once when the component mounts

  // Pagination logic
  const indexOfLastEvent = currentPage * eventsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
  const currentEvents = events.slice(indexOfFirstEvent, indexOfLastEvent);
  const totalPages = Math.ceil(events.length / eventsPerPage);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-6">Completed Events</h1>

      {/* Loading / Error Handling */}
      {loading && <p className="text-center">Loading events...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      {/* Event Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentEvents.map((event) => (
          <div
            key={event.id}
            className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition"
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

            <p className="mt-2">
              <span className="font-semibold">Status:</span>{" "}
              <span
                className={`px-2 py-1 text-xs rounded ${
                  event.status === "completed"
                    ? "bg-green-100 text-green-600"
                    : event.status === "pending"
                    ? "bg-yellow-100 text-yellow-600"
                    : "bg-blue-100 text-blue-600"
                }`}
              >
                {event.status}
              </span>
            </p>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {events.length > eventsPerPage && (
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
  );
}
