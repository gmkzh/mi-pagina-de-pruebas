import { useEffect, useMemo, useState } from 'react';
import {
  Badge,
  Box,
  Button,
  Card,
  CardBody,
  Flex,
  HStack,
  Heading,
  Input,
  Stack,
  Text,
  Textarea,
  VStack,
} from '@chakra-ui/react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

import { useConversation, useConversations, useInternalNote, useSendMessage } from '../api/hooks';
import { MainLayout } from '../components/layout/MainLayout';
import { useAuthStore } from '../store/useAuthStore';
import { Conversation, Message } from '../types/api';

dayjs.extend(relativeTime);

const ConversationsPage = () => {
  const { data: conversations } = useConversations();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  useEffect(() => {
    if (!selectedId && conversations?.length) {
      setSelectedId(conversations[0].id);
    }
  }, [conversations, selectedId]);
  const selectedConversation = useMemo(
    () => conversations?.find((conversation: Conversation) => conversation.id === selectedId) ?? conversations?.[0],
    [conversations, selectedId],
  );
  const conversationId = selectedConversation?.id ?? '';
  const { data: conversationDetail } = useConversation(conversationId);
  const { mutateAsync, isPending } = useSendMessage(conversationId);
  const { mutateAsync: addNote, isPending: isNotePending } = useInternalNote(conversationId);
  const [message, setMessage] = useState('');
  const [internalNote, setInternalNote] = useState('');
  const { user } = useAuthStore();

  const handleSend = async () => {
    if (!selectedConversation || !message) return;
    await mutateAsync({ body: message });
    setMessage('');
  };

  const handleNote = async () => {
    if (!selectedConversation || !internalNote) return;
    await addNote({ body: internalNote });
    setInternalNote('');
  };

  return (
    <MainLayout title="Conversaciones">
      <Flex gap={6} h="calc(100vh - 180px)" minH="500px">
        <Card flex="0 0 320px" overflow="hidden">
          <CardBody p={0}>
            <VStack align="stretch" spacing={0} divider={<Box h="1px" bg="gray.100" />}>
              {conversations?.map((conversation) => (
                <ConversationListItem
                  key={conversation.id}
                  conversation={conversation}
                  isActive={conversation.id === selectedConversation?.id}
                  onSelect={() => setSelectedId(conversation.id)}
                />
              ))}
            </VStack>
          </CardBody>
        </Card>

        {conversationDetail && (
          <Flex flex="1" direction="column" as={Card} overflow="hidden">
            <CardBody display="flex" flexDirection="column" p={0}>
              <Box borderBottomWidth="1px" p={4}>
                <Heading size="md">{conversationDetail.lead?.fullName ?? 'Conversación'}</Heading>
                <HStack spacing={3} mt={1} color="gray.500" fontSize="sm">
                  <Text>{conversationDetail.lead?.phone}</Text>
                  <Badge>{conversationDetail.status}</Badge>
                </HStack>
              </Box>

              <Stack spacing={3} flex="1" overflowY="auto" px={4} py={4} bg="gray.50">
                {conversationDetail.messages?.map((msg) => (
                  <MessageBubble key={msg.id} message={msg} currentUserId={user?.id ?? ''} />
                ))}
              </Stack>

              <Box borderTopWidth="1px" p={4} bg="white">
                <Textarea
                  placeholder="Escribe una respuesta..."
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  mb={3}
                  rows={3}
                />
                <HStack spacing={3}>
                  <Input
                    placeholder="Agregar nota interna"
                    value={internalNote}
                    onChange={(event) => setInternalNote(event.target.value)}
                  />
                  <Button variant="outline" onClick={handleNote} isLoading={isNotePending}>
                    Guardar nota
                  </Button>
                  <Button colorScheme="teal" onClick={handleSend} isLoading={isPending}>
                    Enviar a WhatsApp
                  </Button>
                </HStack>
              </Box>
            </CardBody>
          </Flex>
        )}
      </Flex>
    </MainLayout>
  );
};

const ConversationListItem = ({
  conversation,
  isActive,
  onSelect,
}: {
  conversation: Conversation;
  isActive: boolean;
  onSelect: () => void;
}) => (
  <Box
    as="button"
    textAlign="left"
    px={4}
    py={3}
    bg={isActive ? 'teal.50' : 'white'}
    _hover={{ bg: 'teal.50' }}
    onClick={onSelect}
  >
    <Heading size="sm">{conversation.lead?.fullName ?? 'Sin nombre'}</Heading>
    <Text fontSize="xs" color="gray.500">
      {dayjs(conversation.updatedAt).fromNow()}
    </Text>
    <Text mt={2} noOfLines={2} fontSize="sm" color="gray.600">
      {conversation.messages?.at(-1)?.body ?? 'Sin mensajes'}
    </Text>
  </Box>
);

const MessageBubble = ({ message, currentUserId }: { message: Message; currentUserId: string }) => {
  const isInternal = message.direction === 'INTERNAL';
  const isMine = message.direction === 'OUTBOUND' && message.userId === currentUserId;

  return (
    <Flex justify={isMine ? 'flex-end' : 'flex-start'}>
      <Box
        maxW="70%"
        bg={isInternal ? 'yellow.100' : isMine ? 'teal.500' : 'white'}
        color={isInternal ? 'gray.700' : isMine ? 'white' : 'gray.700'}
        px={4}
        py={2}
        borderRadius="lg"
        boxShadow="sm"
      >
        <Text fontSize="sm">{message.body}</Text>
        <Text fontSize="xs" mt={1} color={isInternal ? 'gray.600' : 'inherit'}>
          {dayjs(message.sentAt).format('DD/MM HH:mm')}
        </Text>
      </Box>
    </Flex>
  );
};

export default ConversationsPage;
