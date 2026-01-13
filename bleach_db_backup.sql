--
-- PostgreSQL database dump
--

\restrict QrMOgr9ZbbJbZgcWT8dh2Opw1tGFKWkwZtopvT8vgGykTZp5QGJbZubpfFMCdiX

-- Dumped from database version 18.1
-- Dumped by pg_dump version 18.1

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: bankai; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.bankai (
    id integer NOT NULL,
    name text NOT NULL,
    activation_command text,
    description text,
    zanpakutou_id integer
);


ALTER TABLE public.bankai OWNER TO postgres;

--
-- Name: bankai_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.bankai_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.bankai_id_seq OWNER TO postgres;

--
-- Name: bankai_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.bankai_id_seq OWNED BY public.bankai.id;


--
-- Name: character_races; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.character_races (
    character_id integer NOT NULL,
    races_id integer NOT NULL
);


ALTER TABLE public.character_races OWNER TO postgres;

--
-- Name: characters; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.characters (
    id integer NOT NULL,
    name text NOT NULL,
    status text,
    clans_id integer,
    gotei_id integer
);


ALTER TABLE public.characters OWNER TO postgres;

--
-- Name: characters_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.characters_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.characters_id_seq OWNER TO postgres;

--
-- Name: characters_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.characters_id_seq OWNED BY public.characters.id;


--
-- Name: clans; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.clans (
    id integer NOT NULL,
    name text NOT NULL
);


ALTER TABLE public.clans OWNER TO postgres;

--
-- Name: clans_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.clans_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.clans_id_seq OWNER TO postgres;

--
-- Name: clans_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.clans_id_seq OWNED BY public.clans.id;


--
-- Name: gotei; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.gotei (
    id integer NOT NULL,
    name text NOT NULL,
    gotei_number integer
);


ALTER TABLE public.gotei OWNER TO postgres;

--
-- Name: gotei_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.gotei_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.gotei_id_seq OWNER TO postgres;

--
-- Name: gotei_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.gotei_id_seq OWNED BY public.gotei.id;


--
-- Name: races; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.races (
    id integer NOT NULL,
    name text NOT NULL
);


ALTER TABLE public.races OWNER TO postgres;

--
-- Name: races_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.races_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.races_id_seq OWNER TO postgres;

--
-- Name: races_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.races_id_seq OWNED BY public.races.id;


--
-- Name: shikai; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.shikai (
    id integer NOT NULL,
    activation_command text,
    description text,
    zanpakutou_id integer
);


ALTER TABLE public.shikai OWNER TO postgres;

--
-- Name: shikai_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.shikai_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.shikai_id_seq OWNER TO postgres;

--
-- Name: shikai_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.shikai_id_seq OWNED BY public.shikai.id;


--
-- Name: zanpakutou; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.zanpakutou (
    id integer NOT NULL,
    character_id integer,
    name text NOT NULL,
    definition text
);


ALTER TABLE public.zanpakutou OWNER TO postgres;

--
-- Name: zanpakutou_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.zanpakutou_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.zanpakutou_id_seq OWNER TO postgres;

--
-- Name: zanpakutou_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.zanpakutou_id_seq OWNED BY public.zanpakutou.id;


--
-- Name: bankai id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bankai ALTER COLUMN id SET DEFAULT nextval('public.bankai_id_seq'::regclass);


--
-- Name: characters id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.characters ALTER COLUMN id SET DEFAULT nextval('public.characters_id_seq'::regclass);


--
-- Name: clans id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clans ALTER COLUMN id SET DEFAULT nextval('public.clans_id_seq'::regclass);


--
-- Name: gotei id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.gotei ALTER COLUMN id SET DEFAULT nextval('public.gotei_id_seq'::regclass);


--
-- Name: races id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.races ALTER COLUMN id SET DEFAULT nextval('public.races_id_seq'::regclass);


--
-- Name: shikai id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.shikai ALTER COLUMN id SET DEFAULT nextval('public.shikai_id_seq'::regclass);


--
-- Name: zanpakutou id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.zanpakutou ALTER COLUMN id SET DEFAULT nextval('public.zanpakutou_id_seq'::regclass);


--
-- Data for Name: bankai; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.bankai (id, name, activation_command, description, zanpakutou_id) FROM stdin;
1	Tensa Zangetsu	Tensa Zangetsu!	Forma final do Zanpakutou	1
\.


--
-- Data for Name: character_races; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.character_races (character_id, races_id) FROM stdin;
1	1
1	3
\.


--
-- Data for Name: characters; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.characters (id, name, status, clans_id, gotei_id) FROM stdin;
1	Ichigo Kurosaki	Alive	1	1
\.


--
-- Data for Name: clans; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.clans (id, name) FROM stdin;
1	Soul Society
2	Hueco Mundo
\.


--
-- Data for Name: gotei; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.gotei (id, name, gotei_number) FROM stdin;
1	Gotei 13	13
2	Gotei 12	12
\.


--
-- Data for Name: races; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.races (id, name) FROM stdin;
1	Shinigami
2	Arrancar
3	Quincy
\.


--
-- Data for Name: shikai; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.shikai (id, activation_command, description, zanpakutou_id) FROM stdin;
1	Zangetsu, release!	Forma inicial do Zanpakutou	1
\.


--
-- Data for Name: zanpakutou; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.zanpakutou (id, character_id, name, definition) FROM stdin;
1	1	Zangetsu	Meu Zanpakutou principal
\.


--
-- Name: bankai_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.bankai_id_seq', 1, true);


--
-- Name: characters_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.characters_id_seq', 1, true);


--
-- Name: clans_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.clans_id_seq', 2, true);


--
-- Name: gotei_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.gotei_id_seq', 2, true);


--
-- Name: races_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.races_id_seq', 3, true);


--
-- Name: shikai_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.shikai_id_seq', 1, true);


--
-- Name: zanpakutou_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.zanpakutou_id_seq', 1, true);


--
-- Name: bankai bankai_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bankai
    ADD CONSTRAINT bankai_pkey PRIMARY KEY (id);


--
-- Name: character_races character_races_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.character_races
    ADD CONSTRAINT character_races_pkey PRIMARY KEY (character_id, races_id);


--
-- Name: characters characters_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.characters
    ADD CONSTRAINT characters_pkey PRIMARY KEY (id);


--
-- Name: clans clans_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.clans
    ADD CONSTRAINT clans_pkey PRIMARY KEY (id);


--
-- Name: gotei gotei_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.gotei
    ADD CONSTRAINT gotei_pkey PRIMARY KEY (id);


--
-- Name: races races_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.races
    ADD CONSTRAINT races_pkey PRIMARY KEY (id);


--
-- Name: shikai shikai_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.shikai
    ADD CONSTRAINT shikai_pkey PRIMARY KEY (id);


--
-- Name: zanpakutou zanpakutou_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.zanpakutou
    ADD CONSTRAINT zanpakutou_pkey PRIMARY KEY (id);


--
-- Name: bankai bankai_zanpakutou_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.bankai
    ADD CONSTRAINT bankai_zanpakutou_id_fkey FOREIGN KEY (zanpakutou_id) REFERENCES public.zanpakutou(id) ON DELETE CASCADE;


--
-- Name: character_races character_races_character_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.character_races
    ADD CONSTRAINT character_races_character_id_fkey FOREIGN KEY (character_id) REFERENCES public.characters(id) ON DELETE CASCADE;


--
-- Name: character_races character_races_races_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.character_races
    ADD CONSTRAINT character_races_races_id_fkey FOREIGN KEY (races_id) REFERENCES public.races(id) ON DELETE CASCADE;


--
-- Name: characters characters_clans_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.characters
    ADD CONSTRAINT characters_clans_id_fkey FOREIGN KEY (clans_id) REFERENCES public.clans(id) ON DELETE SET NULL;


--
-- Name: characters characters_gotei_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.characters
    ADD CONSTRAINT characters_gotei_id_fkey FOREIGN KEY (gotei_id) REFERENCES public.gotei(id) ON DELETE SET NULL;


--
-- Name: shikai shikai_zanpakutou_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.shikai
    ADD CONSTRAINT shikai_zanpakutou_id_fkey FOREIGN KEY (zanpakutou_id) REFERENCES public.zanpakutou(id) ON DELETE CASCADE;


--
-- Name: zanpakutou zanpakutou_character_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.zanpakutou
    ADD CONSTRAINT zanpakutou_character_id_fkey FOREIGN KEY (character_id) REFERENCES public.characters(id) ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

\unrestrict QrMOgr9ZbbJbZgcWT8dh2Opw1tGFKWkwZtopvT8vgGykTZp5QGJbZubpfFMCdiX

