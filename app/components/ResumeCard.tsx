import { Link } from "react-router";
import ScoreCircle from "~/components/ScoreCircle";
import { useEffect, useState } from "react";
import { usePuterStore } from "~/lib/puter";

const ResumeCard = ({
                        resume: { id, companyName, jobTitle, feedback, imagePath },
                    }: {
    resume: Resume;
}) => {
    const { fs } = usePuterStore();
    const [resumeUrl, setResumeUrl] = useState<string>("");

    useEffect(() => {
        const loadResume = async () => {
            try {
                // ✅ Case 1: Static image from /public/images
                if (imagePath.startsWith("/images/")) {
                    setResumeUrl(imagePath);
                    return;
                }

                // ✅ Case 2: Dynamic image (e.g., from virtual file system)
                const blob = await fs.read(imagePath);
                if (!blob) return;
                const url = URL.createObjectURL(blob);
                setResumeUrl(url);
            } catch (err) {
                console.error("Error loading resume image:", err);
            }
        };

        loadResume();

        // Cleanup blob URL if created dynamically
        return () => {
            if (resumeUrl.startsWith("blob:")) {
                URL.revokeObjectURL(resumeUrl);
            }
        };
    }, [imagePath]);

    return (
        <Link
            to={`/resume/${id}`}
            className="resume-card animate-in fade-in duration-1000"
        >
            <div className="resume-card-header">
                <div className="flex flex-col gap-2">
                    {companyName ? (
                        <h2 className="!text-black font-bold break-words">
                            {companyName}
                        </h2>
                    ) : (
                        <h2 className="!text-black font-bold">Resume</h2>
                    )}
                    {jobTitle && (
                        <h3 className="text-lg break-words text-gray-500">{jobTitle}</h3>
                    )}
                </div>

                <div className="flex-shrink-0">
                    <ScoreCircle score={feedback.overallScore} />
                </div>
            </div>

            {resumeUrl && (
                <div className="gradient-border animate-in fade-in duration-1000">
                    <div className="w-full h-full">
                        <img
                            src={resumeUrl}
                            alt={`${companyName} resume`}
                            className="w-full h-[350px] max-sm:h-[200px] object-cover object-top rounded-xl"
                        />
                    </div>
                </div>
            )}
        </Link>
    );
};

export default ResumeCard;
