import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchSubmissions, updateSubmissionApi, deleteSubmissionApi } from '../services/api';
import {
    useReactTable,
    getCoreRowModel,
    flexRender,
} from '@tanstack/react-table';
import { Edit2, Trash2, Check, X } from 'lucide-react';
import Button from '../components/ui/Button';

const EditableCell = ({ getValue, row: { index, original }, column: { id }, table }) => {
    const initialValue = getValue();
    const [value, setValue] = useState(initialValue);

    const isEditing = table.options.meta?.editingRowIndex === index;

    const onBlur = () => {
        table.options.meta?.updateData(index, id, value);
    };

    React.useEffect(() => {
        setValue(initialValue);
    }, [initialValue]);

    if (isEditing) {
        if (id === 'address') {
            return (
                <textarea
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onBlur={onBlur}
                    rows={2}
                    className="w-full px-2 py-1 text-sm border border-sky-300 rounded focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
            )
        }

        const handleChange = (e) => {
            let val = e.target.value;
            if (id === 'phone') {
                val = val.replace(/\D/g, '');
                if (val.length > 10) return;
            }
            setValue(val);
        };

        return (
            <input
                value={value}
                onChange={handleChange}
                onBlur={onBlur}
                className="w-full px-2 py-1 text-sm border border-sky-300 rounded focus:outline-none focus:ring-1 focus:ring-sky-500"
                type={id === 'email' ? 'email' : 'text'}
            />
        );
    }

    return <span className="text-sm truncate max-w-xs">{value}</span>;
};


const TablePage = () => {
    const queryClient = useQueryClient();
    const [editingRowIndex, setEditingRowIndex] = useState(null);
    const [localData, setLocalData] = useState([]);

    const { data: submissions = [], isLoading, isError } = useQuery({
        queryKey: ['submissions'],
        queryFn: fetchSubmissions,
    });

    React.useEffect(() => {
        if (editingRowIndex === null) {
            setLocalData(submissions);
        }
    }, [submissions, editingRowIndex]);

    const updateMutation = useMutation({
        mutationFn: updateSubmissionApi,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['submissions'] });
            setEditingRowIndex(null);
        },
    });

    const deleteMutation = useMutation({
        mutationFn: deleteSubmissionApi,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['submissions'] });
        },
    });

    const columns = React.useMemo(
        () => [
            { header: 'First Name', accessorKey: 'firstName', cell: EditableCell },
            { header: 'Last Name', accessorKey: 'lastName', cell: EditableCell },
            { header: 'Email', accessorKey: 'email', cell: EditableCell },
            { header: 'Phone', accessorKey: 'phone', cell: EditableCell },
            { header: 'Address', accessorKey: 'address', cell: EditableCell },
            { header: 'Degree', accessorKey: 'degree', cell: EditableCell },
            { header: 'University', accessorKey: 'university', cell: EditableCell },
            { header: 'Year', accessorKey: 'graduationYear', cell: EditableCell },
            {
                id: 'actions',
                header: 'Actions',
                cell: ({ row }) => {
                    const isEditing = editingRowIndex === row.index;
                    return (
                        <div className="flex items-center gap-2">
                            {isEditing ? (
                                <>
                                    <button
                                        onClick={() => {
                                            const rowData = localData[row.index];
                                            const emailRegex = /^\S+@\S+\.\S+$/;

                                            if (!emailRegex.test(rowData.email)) {
                                                alert("Invalid email format");
                                                return;
                                            }
                                            if (rowData.phone.length !== 10) {
                                                alert("Phone number must be exactly 10 digits");
                                                return;
                                            }
                                            updateMutation.mutate(rowData);
                                        }}
                                        className="p-1 text-green-600 hover:text-green-800 hover:bg-green-50 rounded"
                                        title="Save"
                                    >
                                        <Check size={18} />
                                    </button>
                                    <button
                                        onClick={() => {
                                            setEditingRowIndex(null);
                                            setLocalData(submissions);
                                        }}
                                        className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
                                        title="Cancel"
                                    >
                                        <X size={18} />
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button
                                        onClick={() => setEditingRowIndex(row.index)}
                                        className="p-1 text-sky-600 hover:text-sky-800 hover:bg-sky-50 rounded transition-colors"
                                        title="Edit"
                                    >
                                        <Edit2 size={18} />
                                    </button>
                                    <button
                                        onClick={() => {
                                            if (window.confirm('Are you sure you want to delete this record?')) {
                                                deleteMutation.mutate(row.original.id);
                                            }
                                        }}
                                        className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors"
                                        title="Delete"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </>
                            )}
                        </div>
                    );
                },
            },
        ],
        [editingRowIndex, localData, updateMutation, deleteMutation, submissions]
    );

    const table = useReactTable({
        data: localData,
        columns,
        getCoreRowModel: getCoreRowModel(),
        meta: {
            editingRowIndex,
            updateData: (rowIndex, columnId, value) => {
                setLocalData((old) =>
                    old.map((row, index) => {
                        if (index === rowIndex) {
                            return { ...old[rowIndex], [columnId]: value };
                        }
                        return row;
                    })
                );
            },
        },
    });

    if (isLoading) return <div className="p-8 text-center text-slate-500">Loading query...</div>;
    if (isError) return <div className="p-8 text-center text-red-500">Error loading data.</div>;

    return (
        <div className="bg-white shadow rounded-lg overflow-hidden mt-6">
            <div className="px-4 py-5 sm:px-6 border-b border-gray-200 flex justify-between items-center">
                <div>
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Submissions Data Table</h3>
                    <p className="mt-1 max-w-2xl text-sm text-gray-500">
                        Powered by TanStack Table and React Query. Inline editing enabled.
                    </p>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <th
                                        key={header.id}
                                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap"
                                    >
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(
                                                header.column.columnDef.header,
                                                header.getContext()
                                            )}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {table.getRowModel().rows.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length} className="px-6 py-10 text-center text-slate-500">
                                    No submissions found. Go add some!
                                </td>
                            </tr>
                        ) : (
                            table.getRowModel().rows.map((row) => (
                                <tr key={row.id} className={editingRowIndex === row.index ? 'bg-sky-50' : 'hover:bg-slate-50'}>
                                    {row.getVisibleCells().map((cell) => (
                                        <td key={cell.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TablePage;
