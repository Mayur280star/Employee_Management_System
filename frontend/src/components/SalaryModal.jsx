import { Dialog, Transition } from "@headlessui/react";
import { Fragment } from "react";

export default function SalaryModal({ employee, onClose }) {
  return (
    <Transition show={true} as={Fragment}>
      <Dialog onClose={onClose} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white p-6 rounded shadow max-w-md w-full">
            <Dialog.Title className="text-lg font-bold mb-4">
              Salary Slip – {employee.name}
            </Dialog.Title>
            <div className="space-y-2">
              <p>
                <strong>Base:</strong> ₹60,000
              </p>
              <p>
                <strong>Allowances:</strong> ₹5,000
              </p>
              <p>
                <strong>Deductions:</strong> ₹3,000
              </p>
              <p>
                <strong>Tax:</strong> ₹7,000
              </p>
              <p className="border-t pt-2 text-green-600 font-semibold">
                Net: ₹55,000
              </p>
            </div>
            <div className="mt-4 text-right">
              <button
                onClick={onClose}
                className="bg-olive-600 text-white px-4 py-2 rounded"
              >
                Close
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Transition>
  );
}
