import { useEffect, useState } from 'react';
import './trackstream.css'

// TanStack Table: https://tanstack.com/table/latest/docs/framework/react/quick-start
import { useTable, tableFeatures, stockFeatures } from '@tanstack/react-table';

const features = tableFeatures(stockFeatures);

// TanStack Table Columns
const trackStreamColumns = [
    {
        accessorKey: 'Id',
        header: "Id",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'ts',
        header: "Timestamp",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'platform',
        header: "Platform",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'ms_played',
        header: "Milliseconds Played",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'conn_country',
        header: "Connected Country",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'ip_addr',
        header: "IP Address",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'master_metadata_track_name',
        header: "Track Name",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'master_metadata_album_artist_name',
        header: "Artist Name",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'master_metadata_album_album_name',
        header: "Album Name",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'spotify_track_uri',
        header: "Spotify Track Link",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'episode_name',
        header: "Episode Name",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'episode_show_name',
        header: "Episode Show Name",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'spotify_episode_uri',
        header: "Spotify Episode Link",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'audiobook_title',
        header: "Audiobook Title",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'audiobook_uri',
        header: "Spotify Audiobook Link",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'audiobook_chapter_uri',
        header: "Spotify Audiobook Chapter Link",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'audiobook_chapter_title',
        header: "Audiobook Chapter",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'reason_start',
        header: "Reason Stream Was Started",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'reason_end',
        header: "Reason Stream Was Ended",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'shuffle',
        header: "Shuffle Mode On",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'skipped',
        header: "Stream Skipped",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'offline',
        header: "User In Offine Mode",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'offline_timestamp',
        header: "Offline Time Stamp",
        cell: (props) => <p>{props.getValue()}</p>
    },
    {
        accessorKey: 'incognito_mode',
        header: "User In Incognito Mode",
        cell: (props) => <p>{props.getValue()}</p>
    },
];

function TrackStreamList() {
    const [trackStreams, setTrackStreams] = useState([]);

    const tanStackTable = useTable({
        key: 'trackStreams',
        features,
        columns: trackStreamColumns,
        data: trackStreams,
    })

    //Table Pagination
    const itemsPerPage = 50;
    const [currentPage, setCurrentPage] = useState(1);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentTrackStreams = trackStreams?.slice(indexOfFirstItem, indexOfLastItem);

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    useEffect(() => {
        getTrackStreams();
    }, []);

    const allTrackStreamsContent = trackStreams.length === 0
        ? <p><em>Parsing your streams...</em></p>
        : 
        <table className="track-stream-table">
            <thead>
                <tr>
                    <th>Time Stamp</th>
                    <th>Platform</th>
                    <th>Milliseconds Played</th>
                    <th>Connected Country</th>
                    <th>IP Address</th>
                    <th>Track Name</th>
                    <th>Artist Name</th>
                    <th>Album Name</th>
                    <th>Spotify Track Link</th>
                    <th>Episode Name</th>
                    <th>Episode Show Name</th>
                    <th>Spotify Episode Link</th>
                    <th>Audiobook Title</th>
                    <th>Spotify Audiobook Link</th>
                    <th>Spotify Audiobook Chapter Link</th>
                    <th>Audiobook Chapter</th>
                    <th>Reason Stream Was Started</th>
                    <th>Reason Stream Was Ended</th>
                    <th>Shuffle Mode On</th>
                    <th>Stream Skipped</th>
                    <th>User In Offine Mode</th>
                    <th>Offline Time Stamp</th>
                    <th>User In Incognito Mode</th>
                </tr>
            </thead>
            <tbody>
                {currentTrackStreams.map(trackStream =>
                    <tr>
                        <td>{trackStream.ts}</td>
                        <td>{trackStream.platform}</td>
                        <td>{trackStream.ms_played}</td>
                        <td>{trackStream.conn_country}</td>
                        <td>{trackStream.ip_addr}</td>
                        <td>{trackStream.master_metadata_track_name}</td>
                        <td>{trackStream.master_metadata_album_artist_name}</td>
                        <td>{trackStream.master_metadata_album_album_name}</td>
                        <td>{trackStream.spotify_track_uri}</td>
                        <td>{trackStream.episode_name}</td>
                        <td>{trackStream.episode_show_name}</td>
                        <td>{trackStream.spotify_episode_uri}</td>
                        <td>{trackStream.audiobook_title}</td>
                        <td>{trackStream.audiobook_uri}</td>
                        <td>{trackStream.audiobook_chapter_uri}</td>
                        <td>{trackStream.audiobook_chapter_title}</td>
                        <td>{trackStream.reason_start}</td>
                        <td>{trackStream.reason_end}</td>
                        <td>{trackStream.shuffle}</td>
                        <td>{trackStream.skipped}</td>
                        <td>{trackStream.offline}</td>
                        <td>{trackStream.offline_timestamp}</td>
                        <td>{trackStream.incognito_mode}</td>
                    </tr> 
                )}
            </tbody>
        </table>

    return (
        <div>
            {allTrackStreamsContent}

            <div>
                <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
                    Previous
                </button>
                <div>
                    Page {currentPage} of {Math.ceil(trackStreams?.length / itemsPerPage)}
                </div>
                <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === Math.ceil(trackStreams?.length / itemsPerPage)} >
                    Next
                </button>
            </div>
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
}

export default TrackStreamList;