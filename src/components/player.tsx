"use client";
import { ButtonGroup, IconButton, Slider, Center } from "@chakra-ui/react";
import ReactHowler from "react-howler";
import React, { useEffect, useRef, useState } from "react";
import {
  MdShuffle,
  MdSkipPrevious,
  MdSkipNext,
  MdOutlinePlayCircleFilled,
  MdOutlinePauseCircleFilled,
  MdOutlineRepeat,
} from "react-icons/md";
import { AiFillAlipaySquare } from "react-icons/ai";
import { formatTime } from "@/lib/formatters";
import { useStoreActions } from "easy-peasy";

export const Player = ({ songs, activeSong }) => {
  const [playing, setPlaying] = useState(true);
  const [index, setIndex] = useState(
    songs.findIndex((s) => s.id === activeSong.id),
  );
  const [seek, setSeek] = useState(0.0);
  const [repeat, setRepeat] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [duration, setDuration] = useState(0.0);
  const [isSeeking, setIsSeeking] = useState(false);

  const soundRef = useRef(null);
  const repeatRef = useRef(repeat);

  const setActiveSong = useStoreActions((state: any) => state.changeActiveSong);

  useEffect(() => {
    let timerId;

    if (playing && !isSeeking) {
      const f = () => {
        setSeek(Number(parseFloat(soundRef.current?.seek()).toFixed(2)));
        timerId = requestAnimationFrame(f);
      };

      timerId = requestAnimationFrame(f);

      return () => cancelAnimationFrame(timerId);
    }

    cancelAnimationFrame(timerId);
  }, [playing, isSeeking]);

  useEffect(() => {
    setActiveSong(songs[index]);
  }, [index, setActiveSong, songs]);

  useEffect(() => {
    repeatRef.current = repeat;
  }, [repeat]);

  const setPlayState = (value: boolean) => {
    setPlaying(value);
  };

  const onShuffle = () => {
    setShuffle((state) => !state);
  };
  const onRepeat = () => {
    setRepeat((state) => !state);
  };

  const prevSong = () => {
    setIndex((state) => {
      return state ? state - 1 : songs.length - 1;
    });
  };

  const nextSong = () => {
    setIndex((state) => {
      if (shuffle) {
        const next = Math.floor(Math.random() * songs.length);

        if (next === state) {
          return nextSong();
        }
        return next;
      }

      return state === songs.length - 1 ? 0 : state + 1;
    });
  };

  const onEnd = () => {
    if (repeatRef.current) {
      setSeek(0);
      soundRef.current?.seek(0);
    } else {
      nextSong();
    }
  };

  const onLoad = () => {
    const songDuration = soundRef.current?.duration();
    setDuration(songDuration);
  };

  const onSeek = (e) => {
    setSeek(parseFloat(e[0]));
    soundRef.current.seek(e[0]);
  };

  return (
    <div>
      <div>
        <ReactHowler
          onLoad={onLoad}
          onEnd={onEnd}
          playing={playing}
          src={activeSong?.url}
          ref={soundRef}
        />
      </div>
      <Center className="text-gray-600">
        <ButtonGroup>
          <IconButton
            outline="none"
            aria-label="shuffle"
            fontSize={"24px"}
            color={shuffle ? "white" : "gray.600"}
            onClick={onShuffle}
          >
            <MdShuffle />
          </IconButton>
          <IconButton
            onClick={prevSong}
            outline="none"
            aria-label="skip"
            fontSize={"24px"}
          >
            <MdSkipPrevious />
          </IconButton>

          {playing ? (
            <IconButton
              outline="none"
              aria-label="pause"
              w={"40px"}
              h="40px"
              color={"white"}
              onClick={() => setPlayState(false)}
            >
              <MdOutlinePauseCircleFilled
                style={{ width: "36px", height: "36px" }}
              />
            </IconButton>
          ) : (
            <IconButton
              outline="none"
              aria-label="play"
              w={"40px"}
              h="40px"
              color={"white"}
              onClick={() => setPlayState(true)}
            >
              <MdOutlinePlayCircleFilled
                style={{ width: "36px", height: "36px" }}
              />
            </IconButton>
          )}

          <IconButton
            onClick={nextSong}
            outline="none"
            aria-label="next"
            fontSize={"24px"}
          >
            <MdSkipNext />
          </IconButton>
          <IconButton
            color={repeat ? "white" : "gray.600"}
            outline="none"
            aria-label="repeat"
            fontSize={"24px"}
            onClick={onRepeat}
          >
            <MdOutlineRepeat />
          </IconButton>
        </ButtonGroup>
      </Center>
      <div className="text-gray-600">
        <div className="flex items-center justify-center">
          <div className="w-[10%]">
            <p className="text-xs">{formatTime(seek)}</p>
          </div>
          <div className="w-[80%]">
            <Slider.Root
              // defaultValue={[0]}
              aria-label={["min", "max"]}
              step={0.1}
              // min={0}
              size={"sm"}
              max={duration ? duration.toFixed(2) : 0}
              // onChange={onSeek}
              value={[seek]}
              onValueChange={(e) => {
                setIsSeeking(true);
                setSeek(e.value[0]);
                soundRef.current?.seek(e.value[0]);
              }}
              onValueChangeEnd={(e) => {
                setIsSeeking(false);
                setSeek(e.value[0]);
                soundRef.current?.seek(e.value[0]);
              }}
              id={"player-range"}
            >
              <Slider.Control>
                <Slider.Track bg={"gray.800"}>
                  <Slider.Range bg={"gray.600"} />
                </Slider.Track>
                <Slider.Thumbs />
              </Slider.Control>
            </Slider.Root>
          </div>
          <div className="w-[10%] text-right">
            <p className="text-xs">{formatTime(duration)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
