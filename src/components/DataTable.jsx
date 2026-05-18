import StatusBadge from "./StatusBadge";
import ActionMenu from "./ActionMenu";

export default function DataTable({
    columns,
    data,
    onEdit,
    onStatus,
    allowEdit = true,
}) {

    return (
        <div
            className="
                bg-white rounded-2xl shadow
                overflow-x-auto overflow-y-visible
            "
        >

            <table className="w-full">

                <thead className="bg-zinc-100">

                    <tr>

                        {columns.map((column) => (

                            <th
                                key={column.key}
                                className="text-left p-4"
                            >
                                {column.label}
                            </th>

                        ))}

                        <th className="p-4">
                            Actions
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {data.map((item, index) => (

                        <tr
                            key={index}
                            className="
                                border-t hover:bg-zinc-50
                            "
                        >

                            {columns.map((column) => (

                                <td
                                    key={column.key}
                                    className="p-4"
                                >

                                    {column.key === "status" ? (

                                        <StatusBadge
                                            status={item[column.key]}
                                        />

                                    ) : (
                                        column.render
                                            ? column.render(item)
                                            : String(item[column.key] ?? "")
                                    )}

                                </td>

                            ))}

                            <td className="p-4">

                                <ActionMenu
                                    item={item}
                                    onEdit={onEdit}
                                    onStatus={onStatus}
                                    allowEdit={allowEdit}
                                />

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}