import { Menu } from "@headlessui/react";
import { EllipsisVertical } from "lucide-react";

export default function ActionMenu({
    item,
    onEdit,
    onStatus,
    allowEdit = true,
}) {

    return (
        <Menu as="div" className="relative">

            <Menu.Button
                className="p-2 rounded-lg hover:bg-zinc-100"
            >
                <EllipsisVertical size={18} />
            </Menu.Button>

            <Menu.Items
                className="
                    absolute right-0 mt-2 w-48
                    bg-white rounded-xl shadow-lg
                    border z-50
                "
            >

                {allowEdit && (
                    <Menu.Item>
                        {({ active }) => (
                            <button
                                onClick={() => onEdit(item)}
                                className={`
                                    w-full text-left px-4 py-2
                                    ${active ? "bg-zinc-100" : ""}
                                `}
                            >
                                Edit
                            </button>
                        )}
                    </Menu.Item>
                )}

                <Menu.Item>
                    {({ active }) => (
                        <button
                            onClick={() => onStatus(item)}
                            className={`
                                w-full text-left px-4 py-2
                                ${active ? "bg-zinc-100" : ""}
                            `}
                        >
                            Change Status
                        </button>
                    )}
                </Menu.Item>

            </Menu.Items>

        </Menu>
    );
}