"use client";
import {
  Table,
  TableBody,
  TableHeader,
  TableRow,
  IconButton,
} from "@chakra-ui/react";
import { BsFillPlayFill } from "react-icons/bs";
import { AiOutlineClockCircle } from "react-icons/ai";
import { formatDate, formatTime } from "@/lib/formatters";
import { useStoreActions } from "easy-peasy";

export const SongsTable = ({ songs }) => {
  const playSongs = useStoreActions((store: any) => store.changeActiveSongs);
  const setActiveSong = useStoreActions((store: any) => store.changeActiveSong);

  const handlePlay = (activeSong?) => {
    setActiveSong(activeSong || songs[0]);
    playSongs(songs);
  };

  return (
    <div className="bg-transparent text-white">
      <div className="p-2.5 mb-5">
        <div className="mb-7.5">
          <IconButton
            aria-label="play"
            colorPalette={"green"}
            size={"lg"}
            rounded="full"
            onClick={() => handlePlay()}
          >
            <BsFillPlayFill fontSize={"30px"} />
          </IconButton>
        </div>
        <Table.Root interactive>
          <Table.Header className="border-b border-[rgba(255,255,255,0.2)]">
            <Table.Row className="bg-transparent!">
              <Table.ColumnHeader>#</Table.ColumnHeader>
              <Table.ColumnHeader>Title</Table.ColumnHeader>
              <Table.ColumnHeader>Date Added</Table.ColumnHeader>
              <Table.ColumnHeader>
                <AiOutlineClockCircle />
              </Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {songs.map((song, index: number) => {
              return (
                <Table.Row
                  borderBottom="none"
                  key={index}
                  onClick={() => handlePlay(song)}
                  className="cursor-pointer transition-all duration-300 bg-transparent!"
                >
                  <Table.Cell borderBottom="none">{index + 1}</Table.Cell>
                  <Table.Cell borderBottom="none">{song.name}</Table.Cell>
                  <Table.Cell borderBottom="none">
                    {formatDate(song.createdAt)}
                  </Table.Cell>
                  <Table.Cell borderBottom="none">
                    {formatTime(song.duration)}
                  </Table.Cell>
                </Table.Row>
              );
            })}
          </Table.Body>
        </Table.Root>
      </div>
    </div>
  );
};
