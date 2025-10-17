import React from "react";

const Tasked = ({handleComplete, inProgressTasks, resolvedTasks}) => {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-3">Task Status</h2>

      {inProgressTasks.length > 0 ? (
        inProgressTasks.map((task) => (
          <div
            key={task.id}
            className="bg-white p-4 rounded-md shadow shadow-gray-300 mb-4"
          >
            <h4 className="text-lg font-medium mb-2">{task.title}</h4>
            <button
              onClick={() => handleComplete(task.id)}
              className="bg-green-600 w-full py-2.5 rounded-md text-white cursor-pointer"
            >
              Complete
            </button>
          </div>
        ))
      ) : (
        <p className="text-sm text-gray-600">No In Progress tasks</p>
      )}

      <div className="mt-5">
        <h3 className="text-xl font-semibold mb-2">Resolved Tasks</h3>
        {resolvedTasks.length > 0 ? (
          resolvedTasks.map((task) => (
            <div key={task.id} className="bg-[#E0E7FF] p-4 rounded-md mb-4">
              <h4 className="text-lg font-medium">{task.title}</h4>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-600">No resolved tasks yet.</p>
        )}
      </div>
    </div>
  );
};

export default Tasked;
