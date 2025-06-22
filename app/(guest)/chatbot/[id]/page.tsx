"use client";
import Avatar from "@/components/Avatar";
import Messages from "@/components/Messages";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  GET_CHAT_SESSION_MESSAGES,
  GET_CHATBOT_BY_ID,
} from "@/graphql/queries/queries";
import { startNewChat } from "@/lib/startNewChat";
import {
  GetChatBotByIdResponse,
  GetChatSessionMessagesResponse,
  GetChatSessionMessagesVariables,
  Message,
} from "@/types/types";
import { useQuery } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormEvent, use, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";

const formSchema = z.object({
  message: z.string().min(2, "Your message is too short"),
});

const ChatbotPage = ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = use(params);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isOpen, setIsOpen] = useState(true);
  const [chatId, setChatId] = useState<number>(0);
  const [guestId, setGuestId] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    },
  });
  const { data: chatBotData } = useQuery<GetChatBotByIdResponse>(
    GET_CHATBOT_BY_ID,
    {
      variables: { id },
    }
  );

  console.log("CHATBOTDATA", chatBotData);

  const { data } = useQuery<
    GetChatSessionMessagesResponse,
    GetChatSessionMessagesVariables
  >(GET_CHAT_SESSION_MESSAGES, {
    variables: {
      id: chatId,
    },
  });

  useEffect(() => {
    if (data) {
      setMessages(data?.chat_sessions?.messages);
    }
  }, [data]);

  const handleInformationSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setLoading(true);

    const result = await startNewChat(name, email, parseInt(id));
    if (!result) {
      setLoading(false);
      return;
    }
    const { chatSessionId, guestSessionId } = result;

    setChatId(chatSessionId);
    setGuestId(guestSessionId);
    setLoading(false);
    setIsOpen(false);
  };
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setLoading(true);
    const { message: formMessage } = values;
    const message = formMessage;
    form.reset();

    if (!name || !email) {
      setIsOpen(true);
      setLoading(false);
      return;
    }

    // handle message flow here

    if (!message.trim()) return;

    //  Optimistically update the UI with the users's message
    const userMessage: Message = {
      id: Date.now() + 1,
      content: message,
      created_at: new Date().toISOString(),
      chat_session_id: chatId,
      sender: "user",
    };

    //  And show loading state for AI resposne
    const loadingMessage: Message = {
      id: Date.now() + 2,
      content: "Thinking",
      created_at: new Date().toISOString(),
      chat_session_id: chatId,
      sender: "ai",
    };

    setMessages((prevMessages) => [
      ...prevMessages,
      userMessage,
      loadingMessage,
    ]);

    try {
      const response = await fetch("/api/send-message", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          clerk_user_id: chatBotData?.chatbots.clerk_user_id,
          chat_session_id: chatId,
          chatbot_id: id,
          content: message,
          name: name,
          guest_id: guestId,
        }),
      });

      const result = await response.json();

      setMessages((prevMessages) =>
        prevMessages.map((msg) =>
          msg.id === loadingMessage.id
            ? { ...msg, content: result.content, id: result.id }
            : msg
        )
      );
    } catch (error) {
      console.error("Error sending message", error);
    }
  };

  return (
    <div className=" w-full bg-gray-100 flex">
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[425px">
          <form onSubmit={handleInformationSubmit}>
            <DialogHeader>
              <DialogTitle>Lets help you out!</DialogTitle>
              <DialogDescription>
                I just need a few details to get started
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div
                className="grid grid-cols-4 items-center
               gap-4"
              >
                <Label htmlFor="name" className="text-right">
                  Name
                </Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                  className="col-span-3"
                />
              </div>
              <div
                className="grid grid-cols-4 items-center
               gap-4"
              >
                <Label htmlFor="email" className="text-right">
                  Email
                </Label>
                <Input
                  id="username"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="johndoe@example.com"
                  className="col-span-3"
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                className="bg-[#f46494]"
                type="submit"
                disabled={!name || !email || loading}
              >
                {!loading ? "Continue" : "Loadin..."}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <div className="flex flex-col w-full max-w-3xl mx-auto bg-white md:rounded-t-lg shadow-2xl md:mt-10">
        <div className="pb-4 border-b sticky top-0 z-50 bg-[#f46494] py-5 px-10 text-white md:rounded-t-lg flex items-center space-x-4">
          <Avatar
            seed={chatBotData?.chatbots.name}
            className="'h-12 w-12 bg-white roundefull border-2 border-white"
          />
          <div>
            <h1 className="truncate text-lg">{chatBotData?.chatbots.name}</h1>
            <p className="text-sm text-gray-300">
              {" "}
              ⚡️ Typically replies Instantly
            </p>
          </div>
        </div>
        <Messages
          messages={messages}
          chatSessionId={chatId}
          chatbotName={chatBotData?.chatbots?.name!}
          guestName={data?.chat_sessions?.guests?.name!}
        />
        <Form {...form}>
          <form
            className="flex items-start sticky bottom-0 z-50 space-x-4 drop-shadow-lg p-4 bg-gray-100 rounded-md"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel hidden>Message</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Type a message..."
                      {...field}
                      className="p-8"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              disabled={form.formState.isSubmitting || !form.formState.isValid}
              type="submit"
              className="h-full"
            >
              Send
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default ChatbotPage;
