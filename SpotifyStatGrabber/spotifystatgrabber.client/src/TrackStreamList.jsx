import { useEffect, useState } from 'react';
import './trackstream.css'

// TanStack Table: https://tanstack.com/table/latest/docs/framework/react/quick-start
import { useTable, tableFeatures, stockFeatures, flexRender, createPaginatedRowModel } from '@tanstack/react-table';

const features = tableFeatures({
    stockFeatures, paginatedRowModel: createPaginatedRowModel()
});

// TanStack Table Columns
const trackStreamColumns = [
    {
        accessorKey: 'Id',
        header: 'Id',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'ts',
        header: 'Timestamp',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'platform',
        header: 'Platform',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'ms_played',
        header: 'Milliseconds Played',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'conn_country',
        header: 'Connected Country',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'ip_addr',
        header: 'IP Address',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'master_metadata_track_name',
        header: 'Track Name',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'master_metadata_album_artist_name',
        header: 'Artist Name',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'master_metadata_album_album_name',
        header: 'Album Name',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'spotify_track_uri',
        header: 'Spotify Track Link',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'episode_name',
        header: 'Episode Name',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'episode_show_name',
        header: 'Episode Show Name',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'spotify_episode_uri',
        header: 'Spotify Episode Link',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'audiobook_title',
        header: 'Audiobook Title',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'audiobook_uri',
        header: 'Spotify Audiobook Link',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'audiobook_chapter_uri',
        header: 'Spotify Audiobook Chapter Link',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'audiobook_chapter_title',
        header: 'Audiobook Chapter',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'reason_start',
        header: 'Reason Stream Was Started',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'reason_end',
        header: 'Reason Stream Was Ended',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'shuffle',
        header: 'Shuffle Mode On',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'skipped',
        header: 'Stream Skipped',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'offline',
        header: 'User In Offine Mode',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'offline_timestamp',
        header: 'Offline Time Stamp',
        cell: (info) => String(info.renderValue()),
    },
    {
        accessorKey: 'incognito_mode',
        header: 'User In Incognito Mode',
        cell: (info) => String(info.renderValue()),
    },
];

function TrackStreamList() {
    const [trackStreams, setTrackStreams] = useState([]);

    // Table Pagination
    

    // TanStack Table
    const tanStackTable = useTable({
        key: 'trackStreams',
        features,
        columns: trackStreamColumns,
        data: trackStreams,
        renderFallbackValue: '',
        initialState: {
            pagination: {
                pageIndex: 0,
                pageSize: 10,
            },
        },
    })

    useEffect(() => {
        getTrackStreams();
    }, []);

    const allTrackStreamsContent = tanStackTable === undefined || tanStackTable.getCoreRowModel().rows.length === 0
        ? <p><em>Parsing your streams...</em></p>
        :
        <table className="track-stream-table">
            <thead>
                {tanStackTable.getHeaderGroups().map((headerGroup) => (
                    <tr key={headerGroup.id}>
                        {headerGroup.headers.map((header) => (
                            <th key={header.id}>
                                {header.isPlaceholder ? null : (
                                    <tanStackTable.FlexRender header={header} />
                                )}
                            </th>
                        ))}
                    </tr>
                ))}
            </thead>
            <tbody>
                {tanStackTable.getRowModel().rows.map((row) => (
                    <tr key={row.id}>
                        {row.getAllCells().map((cell) => (
                            <td key={cell.id}>
                                <tanStackTable.FlexRender cell={cell} />
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
        

    return (
        <div>
            {allTrackStreamsContent}
        </div>
    );

    async function getTrackStreams()
    {
        try {
            const response = await fetch('api/trackstream/gettrackstreams');

            if (!response.ok) {
                throw new Error(`HTTP error: status: ${response.status}`);
            }

            const data = await response.json();
            //console.log(data);
            setTrackStreams(data);
        }
        catch (error) {
            console.log("Error getting track streams:", error);
        }
    }
}

export default TrackStreamList;