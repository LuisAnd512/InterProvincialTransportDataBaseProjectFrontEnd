import { useEffect, useState } from "react";

export default function FormModal({
    isOpen,
    onClose,
    onSubmit,
    fields,
    initialData = {},
    title,
}) {

    const [formData, setFormData] = useState({});

    useEffect(() => {

        setFormData(initialData || {});

    }, [initialData]);

    const handleChange = (e) => {

        const {
            name,
            value,
            type,
        } = e.target;

        setFormData({
            ...formData,

            [name]:
                type === "number"
                    ? value === ""
                        ? ""
                        : Number(value)
                    : value,
        });
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        onSubmit(formData);
    };


    if (!isOpen) return null;

    return (

        <div
            className="
                fixed inset-0
                bg-black/50
                flex items-center justify-center
                z-50 p-4
            "
        >

            <div
                className="
                    bg-white rounded-2xl
                    p-6 w-full max-w-2xl
                    max-h-[90vh]
                    overflow-y-auto
                    shadow-2xl
                "
            >

                {/* HEADER */}

                <div className="mb-6">

                    <h2 className="text-3xl font-bold">
                        {title}
                    </h2>

                    <p className="text-zinc-500 mt-1">
                        Complete the form below
                    </p>

                </div>

                {/* FORM */}

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    {fields.map((field) => (

                        <div key={field.name}>

                            {/* LABEL */}

                            <label
                                className="
                                    block mb-2
                                    font-medium text-sm
                                    text-zinc-700
                                "
                            >
                                {field.label}
                            </label>

                            {/* SELECT */}

                            {field.type === "select" ? (

                                <select
                                    name={field.name}
                                    value={
                                        formData[field.name] || ""
                                    }
                                    onChange={handleChange}
                                    className="
                                        w-full border
                                        border-zinc-300
                                        rounded-xl
                                        p-3
                                        outline-none
                                        focus:ring-2
                                        focus:ring-blue-500
                                        focus:border-blue-500
                                        transition
                                    "
                                >

                                    <option value="">
                                        Select option
                                    </option>

                                    {field.options?.map((option) => (

                                        <option
                                            key={option.value}
                                            value={option.value}
                                        >
                                            {option.label}
                                        </option>

                                    ))}

                                </select>

                            ) : field.type === "textarea" ? (

                                /* TEXTAREA */

                                <textarea
                                    name={field.name}
                                    value={
                                        formData[field.name] || ""
                                    }
                                    onChange={handleChange}
                                    rows={4}
                                    className="
                                        w-full border
                                        border-zinc-300
                                        rounded-xl
                                        p-3
                                        outline-none
                                        focus:ring-2
                                        focus:ring-blue-500
                                        focus:border-blue-500
                                        transition
                                        resize-none
                                    "
                                />

                            ) : (

                                /* INPUT */

                                <input
                                    type={field.type || "text"}
                                    name={field.name}
                                    value={
                                        formData[field.name] || ""
                                    }
                                    onChange={handleChange}
                                    placeholder={
                                        field.placeholder || ""
                                    }
                                    min={field.min}
                                    max={field.max}
                                    step={field.step}
                                    className="
                                        w-full border
                                        border-zinc-300
                                        rounded-xl
                                        p-3
                                        outline-none
                                        focus:ring-2
                                        focus:ring-blue-500
                                        focus:border-blue-500
                                        transition
                                    "
                                />

                            )}

                            {/* HELP TEXT */}

                            {field.helpText && (

                                <p
                                    className="
                                        text-xs text-zinc-500
                                        mt-1
                                    "
                                >
                                    {field.helpText}
                                </p>

                            )}

                        </div>

                    ))}

                    {/* ACTIONS */}

                    <div
                        className="
                            flex justify-end gap-3
                            pt-6
                        "
                    >

                        <button
                            type="button"
                            onClick={onClose}
                            className="
                                border border-zinc-300
                                hover:bg-zinc-100
                                px-5 py-2.5
                                rounded-xl
                                transition
                                font-medium
                            "
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="
                                bg-blue-600
                                hover:bg-blue-700
                                text-white
                                px-5 py-2.5
                                rounded-xl
                                transition
                                font-medium
                                shadow
                            "
                        >
                            Save
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}