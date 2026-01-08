import { useState, useEffect } from "react";
import "../AppQuizOverrides.css";
import "../AppQuizSticky.css";
import HomeLayout from "@/components/HomeLayout";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ChevronRight, CheckCircle, XCircle } from "lucide-react";
import { Link } from "react-router-dom";

interface QuizQuestion {
  type: string;
  question: string;
  options: string[];
  answer: string;
  image?: string;
}

interface QuizGroup {
  id: string;
  title: string;
  questions: QuizQuestion[];
  groupImage?: string;
}

interface QuizTopic {
  name: string;
  questions: QuizQuestion[];
  groups?: QuizGroup[];
}

interface QuizState {
  [key: number]: string | string[];
}

const normalizeImageSrc = (src: string) => {
  if (!src) return src;
  if (src.startsWith("http") || src.startsWith("/quizz/nexgen-quiz/pics/")) return src;
  let normalized = src.replace(/^(\.\.\/)+/, "");
  normalized = normalized.replace(/^pics\//, "");
  return `/quizz/nexgen-quiz/pics/${normalized}`;
};

const parseQuizData = (rawData: string[]): QuizQuestion[] => {
  return rawData.map((item) => {
    const parts = item.split("~");
    const htmlPart = parts[2] || "";
    const imageMatch = htmlPart.match(/<img[^>]*src="([^"]*)"[^>]*>/);
    const questionText = htmlPart
      .replace(/<[^>]*>/g, "")
      .split("<br />")
      .pop()
      ?.trim() || "";
    const rawOptions = [parts[3], parts[4], parts[5]];
    const filteredOptions: string[] = [];
    for (const opt of rawOptions) {
      if (!opt || opt.trim() === "" || opt === "it's ~" || opt === "they face ~") break;
      filteredOptions.push(opt);
    }
    let correctIndex = 0;
    const g = parseInt(parts[0], 10);
    const b = parseInt(parts[1], 10);
    if (!isNaN(g) && !isNaN(b)) {
      const x = (b % 5) + 2;
      correctIndex = g % x;
    }
    if (correctIndex < 0 || correctIndex >= filteredOptions.length) correctIndex = 0;
    const answer = filteredOptions[correctIndex] || filteredOptions[0];
    return {
      type: "radio",
      question: questionText,
      options: filteredOptions,
      answer: answer,
      image: imageMatch ? normalizeImageSrc(imageMatch[1]) : undefined,
    };
  });
};

const anatomicalPlanesData = [
  '16~87~<div style="text-align:center"><img alt="The anatomical planes of the human body, image 1" src="pics/general/anatomical_planes_1.jpg"></div><div style="clear:left"></div><br />What does B indicate?~the median plane~the sagittal plane~the horizontal plane~it\'s ~',
  '26~93~<div style="text-align:center"><img alt="The anatomical planes of the human body, image 1" src="pics/general/anatomical_planes_1.jpg"></div><div style="clear:left"></div><br />The median plane divides the body into ...~anterior and posterior halves~left and right halves~superior and inferior sections~it divides the body into ~',
  '20~18~<div style="text-align:center"><img alt="The anatomical planes of the human body, image 1" src="pics/general/anatomical_planes_1.jpg"></div><div style="clear:left"></div><br />Plane A is ...~the coronal plane~the median plane~the horizontal plane~it\'s ~',
  '16~67~<div style="text-align:center"><img alt="The anatomical planes of the human body, image 1" src="pics/general/anatomical_planes_1.jpg"></div><div style="clear:left"></div><br />A coronal plane divides the body into which of the following?~anterior and posterior portions~superior and inferior portions~lateral and medial portions~it divides the body into ~',
  '20~74~<div style="text-align:center"><img alt="The anatomical planes of the human body, src="pics/general/anatomical_planes_2.jpg"></div><div style="clear:left"></div><br />Which letter indicates a sagittal plane?~E~D~C~it\'s ~',
  '11~68~<div style="text-align:center"><img alt="The anatomical planes of the human body, src="pics/general/anatomical_planes_2.jpg"></div><div style="clear:left"></div><br />Which letter indicates a horizontal (or transverse) plane?~C~D~E~it\'s ~',
  '36~83~<div style="text-align:center"><img alt="The anatomical planes of the human body, src="pics/general/anatomical_planes_2.jpg"></div><div style="clear:left"></div><br />A horizontal plane divides the body into which of the following?~distal and proximal portions~superior and inferior portions~anterior and posterior portions~it divides the body into ~',
  '36~37~<div style="text-align:center"><img alt="Anatomical terms of direction" src="pics/general/anatomy_directions.jpg"></div><div style="clear:left"></div><br />In the internationally accepted \'anatomical position\', the feet are together and the palms of the hands face ...~anteriorly~posteriorly~laterally~they face ~',
  '17~72~<div style="text-align:center"><img alt="Anatomical terms of direction" src="pics/general/anatomy_directions.jpg"></div><div style="clear:left"></div><br />An area of the body nearer to the front (shown as direction C on the image) is referred to as ...~medial~anterior~lateral~it\'s referred to as ~',
  '35~78~<div style="text-align:center"><img alt="Anatomical terms of direction" src="pics/general/anatomy_directions.jpg"></div><div style="clear:left"></div><br />An area of the body further from the median plane (shown as direction D on the image) is referred to as ...~lateral~medial~distal~it\'s referred to as ~',
  '27~48~<div style="text-align:center"><img alt="Anatomical terms of direction" src="pics/general/anatomy_directions.jpg"></div><div style="clear:left"></div><br />Which of the following is lateral to the eye?~the nose~the forehead~the ear~it\'s ~',
  '25~79~<div style="text-align:center"><img alt="Anatomical terms of direction" src="pics/general/anatomy_directions.jpg"></div><div style="clear:left"></div><br />An area of the body closer to the median plane (shown as direction E on the image) is referred to as ...~distal~medial~proximal~it\'s referred to as ~',
  '32~38~<div style="text-align:center"><img alt="Anatomical terms of direction" src="pics/general/anatomy_directions.jpg"></div><div style="clear:left"></div><br />Something closer to the feet (shown as direction F on the image) is referred to as ...~lateral~distal~inferior~it\'s referred to as ~',
  '10~87~<div style="text-align:center"><img alt="Anatomical terms of direction" src="pics/general/anatomy_directions.jpg"></div><div style="clear:left"></div><br />Which of the following is inferior to the left elbow?~the right elbow~the left shoulder~the left hand~it\'s ~',
  '45~33~<div style="text-align:center"><img alt="Anatomical terms of direction" src="pics/general/anatomy_directions.jpg"></div><div style="clear:left"></div><br />An area of the body nearer to the back (shown as direction B on the image) is referred to as ...~posterior~inferior~lateral~it\'s referred to as ~',
];

const initialQuizData = {
  Anatomy: {
    topics: [
      {
        name: "Anatomy of bones",
        questions: [
        ],
        groups: undefined,
      },
      {
        name: "General muscle anatomy",
        questions: [
        ],
        groups: undefined,
      },
    ],
  },
  Physiology: {
    topics: [
      {
        name: "Physiology (index)",
        questions: [
        ],
        groups: undefined,
      },
    ],
  },
};

async function fetchAndParseJsQuiz(url: string): Promise<QuizQuestion[]> {
  try {
    const res = await fetch(url);
    if (!res.ok) return [];
    const text = await res.text();
    return parseFetchedJsContent(text);
  } catch (e) {
    console.warn(`Failed to fetch quiz from ${url}`);
    return [];
  }
}

function parseFetchedJsContent(jsText: string): QuizQuestion[] {
  const raw: string[] = [];
  const re = /quiz\[\s*r\+\+\s*\]\s*=\s*\(\s*(['"`])([\s\S]*?)\1\s*\)\s*;?/g;
  let m;
  while ((m = re.exec(jsText)) !== null) {
    raw.push(m[2]);
  }
  return parseQuizData(raw);
}

async function tryLoadTopic(
  jsUrlPath: string,
  htmlUrlPath: string,
  topicName: string,
  setQuizDataState: (updater: (prev: typeof initialQuizData) => typeof initialQuizData) => void
) {
  let questions = await fetchAndParseJsQuiz(jsUrlPath);
  if (!questions.length) {
    try {
      const res = await fetch(htmlUrlPath);
      if (res.ok) {
        const text = await res.text();
        const refMatch = text.match(/<script[^>]+src=["']([^"']*general.*?movements.*?\.js)["']/i)
                       || text.match(/<script[^>]+src=["']([^"']*movements.*?\.js)["']/i);
        if (refMatch) {
          const ref = refMatch[1].replace(/^(\.\.\/)+/, "");
          const candidateJs = `/quizz/nexgen-quiz/${ref}`;
          questions = await fetchAndParseJsQuiz(candidateJs);
        }
        if (!questions.length) {
          questions = parseFetchedJsContent(text);
        }
      }
    } catch (e) {
      // ignore
    }
  }

  if (questions && questions.length) {
    setQuizDataState((prev) => {
      const copy = { ...prev, Anatomy: { topics: [...prev.Anatomy.topics] } };
      copy.Anatomy.topics = copy.Anatomy.topics.map((t) =>
        t.name === topicName ? { ...t, questions } : t
      );
      return copy;
    });
  }
}
async function tryLoadMultipleTopics(
  fileConfigs: Array<{ jsPath: string; htmlPath: string; topicName: string }>,
  setQuizDataState: (updater: (prev: typeof initialQuizData) => typeof initialQuizData) => void
) {
  for (const config of fileConfigs) {
    let questions = await fetchAndParseJsQuiz(config.jsPath);
    if (!questions.length) {
      try {
        const res = await fetch(config.htmlPath);
        if (res.ok) {
          const text = await res.text();
          const refMatch = text.match(/<script[^>]+src=["']([^"']*\.js)["']/i);
          if (refMatch) {
            const ref = refMatch[1].replace(/^(\.\.\/)+/, "");
            const candidateJs = `/quizz/nexgen-quiz/${ref}`;
            questions = await fetchAndParseJsQuiz(candidateJs);
          }
          if (!questions.length) {
            questions = parseFetchedJsContent(text);
          }
        }
      } catch (e) {
        // ignore
      }
    }

    if (questions && questions.length) {
      setQuizDataState((prev) => {
        const copy = { ...prev, Anatomy: { topics: [...prev.Anatomy.topics] } };
        copy.Anatomy.topics = copy.Anatomy.topics.map((t) =>
          t.name === config.topicName ? { ...t, questions } : t
        );
        return copy;
      });
    }
  }
}
async function fetchText(url: string): Promise<string> {
		try {
			const res = await fetch(url);
			if (!res.ok) return "";
			return await res.text();
		} catch (e) {
			return "";
		}
}

function extractHtmlLinks(indexHtml: string): string[] {
	const links = new Set<string>();
	const re = /href=["']([^"']+\.html)["']/gi;
	let m;
	while ((m = re.exec(indexHtml)) !== null) {
		let href = m[1].replace(/^(\.\.\/)+/, ""); 
		if (!/^https?:\/\//i.test(href) && href) links.add(href);
	}
	return Array.from(links);
}
async function loadTopicFromIndexHtml(
  htmlIndexPath: string,
  topicName: string,
  setQuizDataState: (u: any) => void,
  subject: "Anatomy" | "Physiology" = "Anatomy"
) {
  const indexText = await fetchText(htmlIndexPath);
  if (!indexText) return;

  const linkedHrefs = extractHtmlLinks(indexText);
  if (!linkedHrefs.length) {
    const inline = parseFetchedJsContent(indexText);
    if (inline.length) {
      setQuizDataState((prev: any) => {
        const copy = { ...prev };
        if (!copy[subject]) copy[subject] = { topics: [] };
        const idx = copy[subject].topics.findIndex((t: any) => t.name === topicName);
        if (idx !== -1) {
          copy[subject].topics[idx] = { ...copy[subject].topics[idx], questions: inline };
        } else {
          copy[subject].topics.push({ name: topicName, questions: inline });
        }
        return copy;
      });
    }
    return;
  }

  const groups: QuizGroup[] = [];

  for (const href of linkedHrefs) {
    const candidateHtml = `/quizz/nexgen-quiz/${href}`;
    const pageText = await fetchText(candidateHtml);
    if (!pageText) continue;

    let title = (pageText.match(/<title[^>]*>([^<]+)<\/title>/i) || [])[1] || "";
    if (!title) title = (pageText.match(/<h1[^>]*>([^<]+)<\/h1>/i) || [])[1] || href;

    const normalizeImages = (questions: QuizQuestion[]) =>
      questions.map((q) => ({ ...q, image: q.image ? normalizeImageSrc(q.image) : undefined }));
    let groupImage: string | undefined = undefined;
    const quizDivMatch = pageText.match(/<div[^>]+id=["']quiz["'][^>]*>([\s\S]*?)<\/div>/i);
    if (quizDivMatch && quizDivMatch[1]) {
      const quizDivHtml = quizDivMatch[1];
      const imgInQuizDiv = quizDivHtml.match(/<img[^>]*src=["']([^"']+)["'][^>]*>/i);
      if (imgInQuizDiv && imgInQuizDiv[1]) {
        groupImage = normalizeImageSrc(imgInQuizDiv[1]);
      }
    }
    if (!groupImage) {
      const skeletonFrontMatch = pageText.match(/<img[^>]*src=["']([^"']*human-skeleton2\.jpg)["'][^>]*>/i);
      if (skeletonFrontMatch && skeletonFrontMatch[1]) {
        groupImage = normalizeImageSrc(skeletonFrontMatch[1]);
      }
    }
    if (!groupImage) {
      const allImgMatches = Array.from(pageText.matchAll(/<img[^>]*src=["']([^"']+)["'][^>]*>/gi));
      if (allImgMatches.length) {
        const skipPatterns = [/HeaderSkull\.gif/i, /logo/i, /banner/i, /icon/i, /spanish-flag\.gif/i];
        const relevantImg = allImgMatches.find((m) => {
          const src = m[1];
          return !skipPatterns.some((pat) => pat.test(src));
        });
        if (relevantImg && relevantImg[1]) {
          groupImage = normalizeImageSrc(relevantImg[1]);
        }
      }
    }

    const parsedInline = parseFetchedJsContent(pageText);
    if (parsedInline.length) {
      groups.push({ id: href, title: title.trim(), questions: normalizeImages(parsedInline), groupImage });
      continue;
    }

    const scriptRe = /<script[^>]+src=["']([^"']+\.js)["']/gi;
    let sm;
    const collectedFromJs: QuizQuestion[] = [];
    while ((sm = scriptRe.exec(pageText)) !== null) {
      const jsRef = sm[1].replace(/^(\.\.\/)+/, "");
      const candidateJs = `/quizz/nexgen-quiz/${jsRef}`;
      const jsQuestions = await fetchAndParseJsQuiz(candidateJs);
      if (jsQuestions && jsQuestions.length) collectedFromJs.push(...jsQuestions);
    }
    if (collectedFromJs.length) {
      groups.push({ id: href, title: title.trim(), questions: normalizeImages(collectedFromJs), groupImage });
      continue;
    }

    const fallback = parseFetchedJsContent(pageText);
    if (fallback.length) {
      groups.push({ id: title.trim(), title: title.trim(), questions: normalizeImages(fallback), groupImage });
    }
  }

  if (groups.length) {
    setQuizDataState((prev) => {
      const copy = { ...prev };
      if (!copy[subject]) copy[subject] = { topics: [] };
      const idx = copy[subject].topics.findIndex((t) => t.name === topicName);
      if (idx !== -1) {
        copy[subject].topics[idx] = { ...copy[subject].topics[idx], groups };
      } else {
        copy[subject].topics.push({ name: topicName, questions: [], groups });
      }
      return copy;
    });
    return;
  }

  const inline = parseFetchedJsContent(indexText);
  if (inline.length) {
    setQuizDataState((prev) => {
      const copy = { ...prev };
      if (!copy[subject]) copy[subject] = { topics: [] };
      const idx = copy[subject].topics.findIndex((t) => t.name === topicName);
      if (idx !== -1) {
        copy[subject].topics[idx] = { ...copy[subject].topics[idx], questions: inline };
      } else {
        copy[subject].topics.push({ name: topicName, questions: inline });
      }
      return copy;
    });
  }
}
function QuizPage() {
  const [quizDataState, setQuizDataState] = useState(initialQuizData);
  const [activeMenu, setActiveMenu] = useState<"Anatomy" | "Physiology">("Anatomy");
  const [activeTopic, setActiveTopic] = useState(() => initialQuizData["Anatomy"].topics[0].name);
  const [quizAnswers, setQuizAnswers] = useState<QuizState>({});
  const [showResults, setShowResults] = useState(false);
  const [groupAnswers, setGroupAnswers] = useState<Record<string, QuizState>>({});
  const [groupResults, setGroupResults] = useState<Record<string, { correct: number; total: number; show: boolean }>>({});
 useEffect(() => {
    (async () => {
      await loadTopicFromIndexHtml(
        "/quizz/nexgen-quiz/es/generalterminology.html",
        "General terminology",
        setQuizDataState
      );
      await tryLoadTopic(
        "/quizz/nexgen-quiz/js/general-movements-1.js",
        "/quizz/nexgen-quiz/general-movements-1.html",
        "Body movements",
        setQuizDataState
      );
      await tryLoadMultipleTopics(
        [
          {
            jsPath: "/quizz/nexgen-quiz/js/joints-q1.js",
            htmlPath: "/quizz/nexgen-quiz/joints-q1.html",
            topicName: "Joints",
          },
          {
            jsPath: "/quizz/nexgen-quiz/js/joints-q2.js",
            htmlPath: "/quizz/nexgen-quiz/joints-q2.html",
            topicName: "Joints (Quiz 2)",
          },
        ],
        setQuizDataState
      );
      await tryLoadTopic(
        "/quizz/nexgen-quiz/js/general1.js",
        "/quizz/nexgen-quiz/general1.html",
        "General anatomy facts",
        setQuizDataState
      );
      await loadTopicFromIndexHtml(
        "/quizz/nexgen-quiz/es/skeletalsystem.html",
        "Anatomy of bones",
        setQuizDataState
      );
      await loadTopicFromIndexHtml(
        "/quizz/nexgen-quiz/es/muscularsystem.html",
        "General muscle anatomy",
        setQuizDataState
      );
      await loadTopicFromIndexHtml(
        "/quizz/nexgen-quiz/es/internalorgans.html",
        "Internal Organs and Systems",
        setQuizDataState
      );
      await loadTopicFromIndexHtml(
        "/quizz/nexgen-quiz/es/senses.html",
        "Senses",
        setQuizDataState
      );
      await loadTopicFromIndexHtml(
        "/quizz/nexgen-quiz/es/brain.html",
        "Brain",
        setQuizDataState
      );
      await loadTopicFromIndexHtml(
        "/quizz/nexgen-quiz/es/surfaceanatomy.html",
        "Surface anatomy",
        setQuizDataState
      );
      await loadTopicFromIndexHtml(
        "/quizz/nexgen-quiz/es/physiology.html",
        "Physiology (index)",
        setQuizDataState,
        "Physiology"
      );
      await loadTopicFromIndexHtml(
        "/quizz/nexgen-quiz/es/circulatorymain.html",
        "Circulatory system",
        setQuizDataState,
        "Physiology"
      );
      await loadTopicFromIndexHtml(
        "/quizz/nexgen-quiz/es/digestivemain.html",
        "Digestive system",
        setQuizDataState,
        "Physiology"
      );
      await loadTopicFromIndexHtml(
        "/quizz/nexgen-quiz/es/endocrinemain1.html",
        "Endocrine system",
        setQuizDataState,
        "Physiology"
      );
      await loadTopicFromIndexHtml(
        "/quizz/nexgen-quiz/es/integumentarymain1.html",
        "Integumentary system",
        setQuizDataState,
        "Physiology"
      );
      await loadTopicFromIndexHtml(
        "/quizz/nexgen-quiz/es/lymphatic_system_main.html",
        "Lymphatic system",
        setQuizDataState,
        "Physiology"
      );
      await loadTopicFromIndexHtml(
        "/quizz/nexgen-quiz/es/nervousmain.html",
        "Nervous system",
        setQuizDataState,
        "Physiology"
      );
      await loadTopicFromIndexHtml(
        "/quizz/nexgen-quiz/es/reproductivemain.html",
        "Reproductive system",
        setQuizDataState,
        "Physiology"
      );
      await loadTopicFromIndexHtml(
        "/quizz/nexgen-quiz/es/respiratorymain.html",
        "Respiratory system",
        setQuizDataState,
        "Physiology"
      );
      await loadTopicFromIndexHtml(
        "/quizz/nexgen-quiz/es/urinarymain1.html",
        "Urinary system",
        setQuizDataState,
        "Physiology"
      );
    })();
  }, []);
  const handleGroupAnswerChange = (groupId: string, qIndex: number, answer: string) => {
    setGroupAnswers((prev) => {
      const copy = { ...prev };
      copy[groupId] = { ...(copy[groupId] || {}), [qIndex]: answer };
      return copy;
    });
  };

  const handleGroupSubmit = (groupId: string, questions: QuizQuestion[]) => {
    const answers = groupAnswers[groupId] || {};
    let correct = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.answer) correct++;
    });
    setGroupResults((prev) => ({ ...prev, [groupId]: { correct, total: questions.length, show: true } }));
  };

  const handleGroupReset = (groupId: string) => {
    setGroupAnswers((prev) => {
      const copy = { ...prev };
      delete copy[groupId];
      return copy;
    });
    setGroupResults((prev) => {
      const copy = { ...prev };
      delete copy[groupId];
      return copy;
    });
  };

  const currentTopics = quizDataState[activeMenu].topics;
  const currentTopic = currentTopics.find((t) => t.name === activeTopic) || currentTopics[0];
  const isGrouped = !!currentTopic.groups && currentTopic.groups.length > 0;

  const handleAnswerChange = (questionIndex: number, answer: string) => {
    setQuizAnswers((prev) => ({
      ...prev,
      [questionIndex]: answer,
    }));
  };

  const calculateScore = () => {
    let correct = 0;
    currentTopic.questions.forEach((question, index) => {
      if (quizAnswers[index] === question.answer) {
        correct++;
      }
    });
    return { correct, total: currentTopic.questions.length };
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const handleReset = () => {
    setQuizAnswers({});
    setShowResults(false);
  };

  const { correct, total } = calculateScore();
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

  return (
    <HomeLayout>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header with Back Button */}
          <div className="mb-8 flex items-center space-x-4">
            <Link to="/">
              <Button variant="outline" size="sm" className="hover:bg-primary hover:text-white transition-all duration-300">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Home
              </Button>
            </Link>
            <h1 className="text-4xl font-bold text-gray-900">Nexgen Quiz</h1>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar - Menu Navigation */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Select Subject</h2>
                <div className="space-y-3 mb-6">
                  {(["Anatomy", "Physiology"] as const).map((menu) => (
                    <button
                      key={menu}
                      onClick={() => {
                        setActiveMenu(menu);
                        const firstTopic = quizDataState[menu].topics[0]?.name;
                        if (firstTopic) setActiveTopic(firstTopic);
                        handleReset();
                      }}
                      className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition-all duration-300 ${
                        activeMenu === menu
                          ? "bg-primary text-white shadow-lg"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {menu}
                    </button>
                  ))}
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-3">Topics</h3>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {currentTopics.map((topic) => (
                    <button
                      key={topic.name}
                      onClick={() => {
                        setActiveTopic(topic.name);
                        handleReset();
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-300 flex items-center justify-between group ${
                        activeTopic === topic.name
                          ? "bg-secondary text-white shadow-md"
                          : "bg-white border border-gray-200 text-gray-700 hover:border-primary hover:bg-primary/5"
                      }`}
                    >
                      <span className="font-medium truncate">{topic.name}</span>
                      <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Content - Quiz */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-xl shadow-lg p-8">
                {/* Topic Title */}
                <div className="mb-8 pb-6 border-b-2 border-gray-200">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">{activeTopic}</h2>
                  <p className="text-gray-600">
                    {isGrouped ? `${currentTopic.groups!.reduce((s, g) => s + g.questions.length, 0)} questions • ${activeMenu}` : `${currentTopic.questions.length} question${currentTopic.questions.length !== 1 ? "s" : ""} • ${activeMenu}`}
                  </p>
                </div>

                {/* If grouped => render accordion per group */}
                {isGrouped ? (
                  <div className="space-y-4">
                    {currentTopic.groups!.map((group) => {
                      const result = groupResults[group.id];
                      const answers = groupAnswers[group.id] || {};
                      const submitted = !!result && result.show;
                      group.title = group.title.replace("Free Anatomy Quiz - ", "");
                      return (
                        <details key={group.id} className="bg-gray-50 rounded-lg border p-4">
                          <summary className="cursor-pointer font-semibold">{group.title}</summary>
                          <div className="mt-4 flex flex-row gap-6">
                            {/* Left: Questions */}
                            <div className="flex-1 space-y-4">
                              {group.questions.map((question, qIdx) => (
                                <div key={qIdx} className="p-4 rounded-lg border">
                                  {question.image && question.image !== "/quizz/nexgen-quiz/pics/french-flag.gif" && (
                                    <img src={question.image} alt="" className="w-full h-40 object-cover mb-3 rounded" />
                                  )}
                                  <div className="font-medium mb-2">{qIdx + 1}. {question.question}</div>
                                  <div className="space-y-2">
                                    {question.options.map((opt, optIdx) => {
                                      const userSelected = answers[qIdx] === opt;
                                      const isCorrect = opt === question.answer;
                                      // determine classes when submitted
                                      const base = "flex items-center p-2 rounded border ";
                                      let classes = "bg-white border-gray-200";
                                      if (submitted) {
                                        if (isCorrect) {
                                          classes = "bg-green-100 border-green-500";
                                        } else if (userSelected && !isCorrect) {
                                          classes = "bg-red-100 border-red-500";
                                        } else {
                                          classes = "bg-white border-gray-200";
                                        }
                                      } else {
                                        // not submitted
                                        classes = userSelected ? "bg-primary/10 border-primary" : "bg-white border-gray-200";
                                      }
                                      return (
                                        <label key={optIdx} className={base + classes}>
                                          <input
                                            type="radio"
                                            name={`grp-${group.id}-q-${qIdx}`}
                                            checked={userSelected}
                                            onChange={() => handleGroupAnswerChange(group.id, qIdx, opt)}
                                            className="w-4 h-4"
                                            disabled={submitted}
                                          />
                                          <span className="ml-3">{opt}</span>
                                        </label>
                                      );
                                    })}
                                  </div>
                                </div>
                              ))}

                              <div className="flex items-center space-x-3 mt-2">
                                <Button onClick={() => handleGroupSubmit(group.id, group.questions)} className="bg-primary text-white">Submit Group</Button>
                                <Button variant="outline" onClick={() => handleGroupReset(group.id)}>Reset Group</Button>
                                {result && result.show && (
                                  <div className="ml-auto text-sm">
                                    <div className="font-semibold">{Math.round((result.correct / result.total) * 100)}% — {result.correct}/{result.total}</div>
                                  </div>
                                )}
                              </div>
                            </div>
                            {/* Right: Sticky Group Image */}
                            {group.groupImage && group.groupImage !== "/quizz/nexgen-quiz/pics/french-flag.gif" && (
                              <div className="hidden md:block min-w-[240px] max-w-[320px]">
                                <div style={{ position: "sticky", top: "2rem", zIndex: 1 }}>
                                  <img src={group.groupImage} alt={group.title} className="w-full h-72 object-contain rounded shadow border bg-white" />
                                </div>
                              </div>
                            )}
                          </div>
                        </details>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-8 mb-8">
                    {currentTopic.questions.map((question: QuizQuestion, idx) => (
                      <div
                        key={idx}
                        className={`p-6 rounded-lg border-2 transition-all duration-300 ${
                          showResults
                            ? quizAnswers[idx] === question.answer
                              ? "border-green-300 bg-green-50"
                              : "border-red-300 bg-red-50"
                            : "border-gray-200 bg-gray-50 hover:border-primary/50"
                        }`}
                      >
                        {/* Question Image */}
                        {question.image && (
                          <div className="mb-4 rounded-lg overflow-hidden">
                            <img
                              src={question.image}
                              alt="Question visual"
                              className="w-full h-48 object-cover"
                            />
                          </div>
                        )}

                        {/* Question Text */}
                        <div className="flex items-start justify-between mb-4">
                          <h3 className="text-lg font-semibold text-gray-900 flex-1">
                            <span className="text-primary font-bold mr-3">{idx + 1}.</span>
                            {question.question}
                          </h3>
                          {showResults && (
                            <div className="ml-4">
                              {quizAnswers[idx] === question.answer ? (
                                <CheckCircle className="h-6 w-6 text-green-600" />
                              ) : (
                                <XCircle className="h-6 w-6 text-red-600" />
                              )}
                            </div>
                          )}
                        </div>

                        {/* Options */}
                        {question.type === "radio" && (
                          <div className="space-y-3">
                            {question.options.map((option, optIdx) => (
                              <label
                                key={optIdx}
                                className={`flex items-center p-3 rounded-lg cursor-pointer transition-all duration-300 border-2 ${
                                  quizAnswers[idx] === option
                                    ? showResults
                                      ? option === question.answer
                                        ? "border-green-500 bg-green-100"
                                        : "border-red-500 bg-red-100"
                                      : "border-primary bg-primary/10"
                                    : showResults && option === question.answer
                                    ? "border-green-500 bg-green-100"
                                    : "border-gray-200 bg-white hover:border-gray-300"
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={`q${idx}`}
                                  value={option}
                                  checked={quizAnswers[idx] === option}
                                  onChange={(e) => handleAnswerChange(idx, e.target.value)}
                                  disabled={showResults}
                                  className="w-4 h-4 cursor-pointer"
                                />
                                <span className="ml-3 text-gray-900 font-medium">{option}</span>
                              </label>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Results Section */}
                {showResults && (
                  <div className="mb-8 p-6 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/30">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Quiz Results</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-white rounded-lg p-4 text-center">
                        <div className="text-3xl font-bold text-primary">{percentage}%</div>
                        <div className="text-sm text-gray-600 font-medium">Score</div>
                      </div>
                      <div className="bg-white rounded-lg p-4 text-center">
                        <div className="text-3xl font-bold text-green-600">{correct}</div>
                        <div className="text-sm text-gray-600 font-medium">Correct</div>
                      </div>
                      <div className="bg-white rounded-lg p-4 text-center">
                        <div className="text-3xl font-bold text-red-600">{total - correct}</div>
                        <div className="text-sm text-gray-600 font-medium">Incorrect</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Global action buttons: hide global submit when grouped */}
                {!isGrouped && (
                  <div className="flex space-x-4">
                    {!showResults ? (
                      <Button
                        onClick={handleSubmit}
                        disabled={Object.keys(quizAnswers).length === 0}
                        className="flex-1 bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold text-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Submit Quiz
                      </Button>
                    ) : (
                      <>
                        <Button
                          onClick={handleReset}
                          variant="outline"
                          className="flex-1 py-3 rounded-lg font-semibold text-lg border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300"
                        >
                          Try Again
                        </Button>
                        <Button
                          onClick={() => {
                            setActiveTopic(currentTopics[0].name);
                            handleReset();
                          }}
                          className="flex-1 bg-secondary hover:bg-secondary-dark text-white py-3 rounded-lg font-semibold text-lg transform hover:scale-105 transition-all duration-300"
                        >
                          Next Topic
                        </Button>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </HomeLayout>
  );
}

export default QuizPage;
