import React, { use, useEffect, useState } from "react";
import TicketCart from "./TicketCart";
import TicketCard from "./TicketCard";
import Tasked from "./Tasked";
import { toast } from "react-toastify";

const TicketSysten = ({ tiketDataPromise }) => {
  const tiket = use(tiketDataPromise);

  const [data, setData] = useState(tiket);
  const [inProgressTasks, setInProgressTasks] = useState([]);
  const [resolvedTasks, setResolvedTasks] = useState([]);

  useEffect(() => {
    const initialInProgress = tiket.filter((t) => t.status === "In Progress");
    setInProgressTasks(initialInProgress);
  }, [tiket]);

  const handleAddToInProgress = (task) => {
    if (task.status === "Open") {
      const updatedTask = { ...task, status: "In Progress" };
      setData((prev) => prev.map((t) => (t.id === task.id ? updatedTask : t)));
      setInProgressTasks((prev) => [...prev, updatedTask]);
      toast.info(`"${task.title}" added to In Progress`);
    } else if (task.status === "In Progress") {
      toast.warn(`"${task.title}" is already in progress`);
    }
  };

  const handleComplete = (taskId) => {
    const task = inProgressTasks.find((t) => t.id === taskId);
    if (!task) return;

    setInProgressTasks((prev) => prev.filter((t) => t.id !== taskId));
    setResolvedTasks((prev) => [...prev, task]);
    setData((prevData) => prevData.filter((t) => t.id !== taskId));

    toast.success(`"${task.title}" task completed!`);
  };

  return (
    <div className="bg-[#f5f5f5] py-10">
      <TicketCart
        inProgressCount={inProgressTasks.length}
        resolvedCount={resolvedTasks.length}
      />

      <main>
        <section className="px-6 py-3 md:px-16 lg:px-24 xl:px-32">
          <h2 className="text-2xl font-semibold mb-3">Customer Tickets</h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.map((ticket) => (
                  <div
                    key={ticket.id}
                    onClick={() => handleAddToInProgress(ticket)}
                  >
                    <TicketCard ticeking={ticket} />
                  </div>
                ))}
              </div>
            </div>

            <Tasked
              handleComplete={handleComplete}
              resolvedTasks={resolvedTasks}
              inProgressTasks={inProgressTasks}
            />
          </div>
        </section>
      </main>
    </div>
  );
};

export default TicketSysten;
