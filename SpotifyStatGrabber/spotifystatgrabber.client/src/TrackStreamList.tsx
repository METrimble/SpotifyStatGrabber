import { useEffect, useState, useRef } from 'react';
import './trackstream.css';
import Select from 'react-select';
import type {MultiValue} from 'react-select';
import makeAnimated from 'react-select/animated';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

// TanStack Table: https://tanstack.com/table/latest/docs/framework/react/quick-start
import { useTable, tableFeatures, stockFeatures, createPaginatedRowModel, rowPaginationFeature, type PaginationState,} from '@tanstack/react-table';

const features = tableFeatures({
    ...stockFeatures, paginatedRowModel: createPaginatedRowModel(), rowPaginationFeature 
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
        enableHiding: false,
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

const trackStreamColumnOptions = [
    {value: 'Id', label: 'Id'},
    {value: 'ts', label: 'Timestamp'},
    {value: 'platform', label: 'Platform'},
    {value: 'ms_played', label: 'Milliseconds Played'},
    {value: 'conn_country', label: 'Connected Country'},
    {value: 'ip_addr', label: 'IP Address'},
    {value: 'master_metadata_track_name', label: 'Track Name'},
    {value: 'master_metadata_album_artist_name', label: 'Artist Name'},
    {value: 'master_metadata_album_album_name', label: 'Album Name'},
    {value: 'spotify_track_uri', label: 'Spotify Track Link'},
    {value: 'episode_name', label: 'Epidsode Name'},
    {value: 'episode_show_name', label: 'Episode Show Name'},
    {value: 'spotify_episode_uri', label: 'Spotify Episode Link'},
    {value: 'audiobook_title', label: 'Audiobook Title'},
    {value: 'audiobook_uri', label: 'Spotify Audiobook Link'},
    {value: 'audiobook_chapter_uri', label: 'Spotify Chapter Link'},
    {value: 'audiobook_chapter_title', label: 'Audiobook Chapter'},
    {value: 'reason_start', label: 'Reason Stream Was Started'},
    {value: 'reason_end', label: 'Reason Stream Was Ended'},
    {value: 'shuffle', label: 'Shuffle Mode On'},
    {value: 'skipped', label: 'Stream Skipped'},
    {value: 'offline', label: 'User In Offine Mode'},
    {value: 'offline_timestamp', label: 'Offline Time Stamp'},
    {value: 'incognito_mode', label: 'User In Incognito Mode'}
];

const animatedSelectComponent = makeAnimated();

// Min and Max Date Constants
const minDate = new Date(2000, 0, 1); // Surely no one was on Spotify in 2000? 
const maxDate = new Date(); // Today is maximum date

function TrackStreamList() {
    const [trackStreams, setTrackStreams] = useState([]);

    // Column Visibility
    const [columnVisibility, setColumnVisibility] = useState({
      Id: false,
      ts: true,
      platform: false,
      ms_played: true,
      conn_country: false,
      ip_addr: false,
      master_metadata_track_name: true,
      master_metadata_album_artist_name: true,
      master_metadata_album_album_name: true,
      spotify_track_uri: true,
      episode_name: false,
      episode_show_name: false,
      spotify_episode_uri: false,
      audiobook_title: false,
      audiobook_uri: false,
      audiobook_chapter_uri: false,
      audiobook_chapter_title: false,
      reason_start: true,
      reason_end: true,
      shuffle: true,
      skipped: true,
      offline: true,
      offline_timestamp: false,
      incognito_mode: false
    });

    // Table Pagination
    const [pagination, setPagination] = useState<PaginationState>({
      pageIndex: 0, // initial page index
      pageSize: 20, // default page size
    })

    // TanStack Table
    const tanStackTable = useTable({
        key: 'trackStreams',
        features,
        columns: trackStreamColumns,
        data: trackStreams,
        renderFallbackValue: '',
        onPaginationChange: setPagination,
        state: {
            pagination,
            columnVisibility
        },
        onColumnVisibilityChange: setColumnVisibility,
        manualFiltering: true,
    })

    // Column Selector State
    const [selectedColumns, setSelectedColumns] = useState<MultiValue<{
        value: string;
        label: string;
    }> | null>(tanStackTable.getVisibleFlatColumns().map((column) => (trackStreamColumnOptions.find((option) => option.value === column.id))));

    const handleColumnVisibility = (newSelectedColumns) => {
        setSelectedColumns(newSelectedColumns);

        const tanStackVisibility: Record<string, boolean> = {};
        tanStackTable.getAllColumns().forEach((column) => {
          tanStackVisibility[column.id] = newSelectedColumns.some(
            (option) => option.value === column.id
          );
        });

        tanStackTable.setColumnVisibility(tanStackVisibility);
    };

    // Filter by Date
    const [startDate, setStartDate] = useState<Date | null>(minDate);
    const [endDate, setEndDate] = useState<Date | null>(maxDate);

    const filterByDate = (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("startDate",  (new Date(startDate)).toUTCString());
        formData.append("endDate", (new Date(endDate)).toUTCString());

        getFilteredTrackStreams(formData);
    };

    // Get Track Streams from API 
    useEffect(() => {
        getTrackStreams();
    }, []);

    // Column Selector 
    const columnSelector = 
		<Select closeMenuOnSelect={false}
				components={animatedSelectComponent}
				isMulti
				options={trackStreamColumnOptions}        
                value={selectedColumns}
                onChange={handleColumnVisibility}/>

    // Pagination Buttons
    const paginationButtons = <div> 
            <button
              onClick={() => tanStackTable.firstPage()}
              disabled={!tanStackTable.getCanPreviousPage()}
            >
              {'<<'}
            </button>

            <button
              onClick={() => tanStackTable.previousPage()}
              disabled={!tanStackTable.getCanPreviousPage()}
            >
              {'<'}
            </button>

            <button
              onClick={() => tanStackTable.nextPage()}
              disabled={!tanStackTable.getCanNextPage()}
            >
              {'>'}
            </button>

            <button
              onClick={() => tanStackTable.lastPage()}
              disabled={!tanStackTable.getCanLastPage()}
            >
              {'>>'}
            </button>

            <p>{pagination.pageIndex} of {tanStackTable.getPageCount()}</p>
    </div> 

    // Date Filter Selector
    const dateSelector = 
    <div>
        <form onSubmit={filterByDate}>
            <DatePicker selected={startDate} onChange={setStartDate} maxDate={maxDate} minDate={minDate} />
            <DatePicker selected={endDate} onChange={setEndDate} maxDate={maxDate} minDate={minDate} />
            <button type="submit">Filter by Date</button>
        </form>
    </div>

    const allTrackStreamsContent = tanStackTable === undefined || tanStackTable.getCoreRowModel().rows.length === 0
        ? <div><p><em>Parsing your streams...</em></p></div>
        :
        <div>
            {columnSelector}
            {dateSelector}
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
                            {row.getVisibleCells().map((cell) => (
                                <td key={cell.id}>
                                    <tanStackTable.FlexRender cell={cell} />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
            {paginationButtons}
        </div>

    return (
        <div id='allTrackStreamsContent'>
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
            setTrackStreams(data);
        }
        catch (error) {
            console.log("Error getting track streams:", error);
        }
    }

    async function getFilteredTrackStreams(filters)
    {
        try {
            const response = await fetch('api/trackstream/getfilteredtrackstreams', {
                method: "POST",
                body: filters
            });

            if (!response.ok) {
                throw new Error(`HTTP error: status: ${response.status}`);
            }

            console.log("I got the filter");
            const data = await response.json();
            setTrackStreams(data);
        }
        catch (error) {
            console.log("Error getting track streams:", error);
        }
    }
}

export default TrackStreamList;