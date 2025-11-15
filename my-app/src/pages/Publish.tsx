import axios from "axios"
import { Appbar } from "../components/Appbar"
import { BACKEND_URL } from "../config"
import { ChangeEvent, useState } from "react"
import { useNavigate } from "react-router-dom"

export const Publish = () => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const navigate = useNavigate();

    async function handlePublish() {
        try {
            const token = localStorage.getItem("token");

            if (!token) {
                alert("You are not logged in");
                return;
            }

            console.log("Token from localStorage:", token);

            const response = await axios.post(
                `${BACKEND_URL}/api/v1/blog`,
                { title, content },
                {
                    headers: {
                        Authorization: token  
                    }
                }
            );

            console.log("Publish Response:", response.data);

            if (response.data && response.data.id) {
                navigate(`/blog/${response.data.id}`);
            } else {
                alert("Publish failed: " + (response.data.msg || "Unknown error"));
            }

        } catch (error) {
            console.error("Publish error:", error);
            alert("Failed to publish post.");
        }
    }

    return (
        <div>
            <Appbar />
            <div className="flex justify-center">
                <div className="max-w-screen-lg w-full">
                    <input
                        onChange={(e) => setTitle(e.target.value)}
                        className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full p-3.5 shadow-xs placeholder:text-body"
                        placeholder="Title"
                    />
                </div>
            </div>

            <div className="flex justify-center">
                <div className="max-w-screen-lg w-full py-3">
                    <Texteditor onChange={(e) => setContent(e.target.value)} />
                </div>
            </div>

            <div className="flex justify-center">
                <div className="max-w-screen-lg w-full">
                    <button
                        onClick={handlePublish}
                        type="button"
                        className="text-body bg-green-300 box-border border border-default-medium hover:bg-green-500 hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
                    >
                        Publish
                    </button>
                </div>
            </div>
        </div>
    );
};

function Texteditor({ onChange }: { onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void }) {
    return (
        <div>
            <div className="w-full mb-4 border">
                <div className="px-4 py-2">
                    <textarea
                        onChange={onChange}
                        rows={20}
                        className="block w-full px-0 text-sm text-heading placeholder:text-body focus:outline-none"
                        placeholder="Write your thoughts..."
                    ></textarea>
                </div>
            </div>
        </div>
    );
}
