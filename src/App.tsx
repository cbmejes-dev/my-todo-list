

import {
  ChakraProvider,
  Box,
  Heading,
  Input,
  Button,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Select,
  Stack,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Textarea,
} from '@chakra-ui/react';
import React, { useState } from 'react';
import './App.css';
import './custom-style.css';


interface Todo {
  item: string;
  created: string;
  target: string;
  status: string;
  reason?: string;
}

import { Menu, MenuButton, MenuList, MenuItem, IconButton } from '@chakra-ui/react';
import { FiMoreHorizontal } from 'react-icons/fi';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;
  const [input, setInput] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [status, setStatus] = useState('Pending');
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [blockIdx, setBlockIdx] = useState<number | null>(null);
  const [blockReason, setBlockReason] = useState('');

  const addTodo = () => {
    if (input.trim() && targetDate) {
      setTodos([
        ...todos,
        {
          item: input.trim(),
          created: new Date().toLocaleDateString(),
          target: targetDate,
          status,
        },
      ]);
      setInput('');
      setTargetDate('');
      setStatus('Pending');
    }
  };

  const removeTodo = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const markCompleted = (index: number) => {
    setTodos(todos.map((todo, i) =>
      i === index ? { ...todo, status: 'Completed' } : todo
    ));
  };

  const startTodo = (index: number) => {
    setTodos(todos.map((todo, i) =>
      i === index ? { ...todo, status: 'In Progress' } : todo
    ));
  };

  const resumeTodo = (index: number) => {
    setTodos(todos.map((todo, i) =>
      i === index ? { ...todo, status: 'In Progress' } : todo
    ));
  };

  const openBlockModal = (index: number) => {
    setBlockIdx(index);
    setBlockReason('');
    onOpen();
  };

  const handleBlock = () => {
    if (blockIdx !== null && blockReason.trim()) {
      setTodos(todos.map((todo, i) =>
        i === blockIdx ? { ...todo, status: 'Blocked', reason: blockReason.trim() } : todo
      ));
      onClose();
      setBlockIdx(null);
      setBlockReason('');
    }
  };

  // Filter todos by search
  const filteredTodos = todos.filter(todo => {
    const q = search.toLowerCase();
    return (
      todo.item.toLowerCase().includes(q) ||
      todo.status.toLowerCase().includes(q) ||
      (todo.reason ? todo.reason.toLowerCase().includes(q) : false)
    );
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredTodos.length / itemsPerPage);
  const paginatedTodos = filteredTodos.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <Box m="0" 
          boxShadow="md" 
          borderRadius="md" 
          bg="cyan.100" 
          fontSize="sm"
          minH={'90vh'}
          w='100%'
          p={4}>
        <Heading mb={4} textAlign="center" fontSize="lg">MY TO DO LIST</Heading>
  <Box 
      display={{ md: 'grid' }} 
      gridTemplateColumns={{ md: '1fr 3fr' }} 
      gap={4}
      p={4}
      >
          {/* Input Section */}
          <Box>
            <Stack spacing={4}>
              <Box>
                <label htmlFor="todo-input" style={{ fontWeight: 'bold', marginBottom: 4, display: 'block' }}>Todo Item</label>
                <Input
                  id="todo-input"
                  placeholder="Add a new todo"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  bg={'white'}
                  size="sm"
                  borderRadius={5}
                />
              </Box>
              <Box>
                <label htmlFor="target-date" style={{ fontWeight: 'bold', marginBottom: 4, display: 'block' }}>Target Date</label>
                <Input
                  id="target-date"
                  type="date"
                  value={targetDate}
                  onChange={e => setTargetDate(e.target.value)}
                  placeholder="Target date"
                  bg={'white'}
                  size="sm"
                  borderRadius={5}
                />
              </Box>
              <Box>
                <label htmlFor="status-select" style={{ fontWeight: 'bold', marginBottom: 4, display: 'block' }}>Status</label>
                <Select id="status-select" 
                  value={status} onChange={e => setStatus(e.target.value)} 
                  bg={'white'} 
                  size="sm" 
                  borderRadius={5}>
                  <option value="Pending">Pending</option>
                  <option value="Completed">Blocked</option>
                </Select>
              </Box>
              <Button colorScheme="green" onClick={addTodo} variant="solid" width="100%" size="sm">
                Add
              </Button>
            </Stack>
          </Box>
          {/* Table Section */}
          <Box position="relative" height="95%" width="100%">
            <Box mb={2} display="flex" justifyContent="flex-end">
              <Input
                id='search'
                placeholder="Search todos..."
                value={search}
                onChange={e => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                size="sm"
                width="300px"
                maxW="100%"
                bg={'white'}
                borderRadius={5}
              />
              
            </Box>
            <Table variant="striped" colorScheme='teal' sx={{'th, td': {px: 1, py: 1}, 'tr': {height: '24px'}}}>
              <Thead>
                <Tr>
                  <Th>Item #</Th>
                  <Th>Todo</Th>
                  <Th>Date Created</Th>
                  <Th>Target Date</Th>
                  <Th>Status</Th>
                  <Th>Reason</Th>
                  <Th>Action</Th>
                </Tr>
              </Thead>
              <Tbody>
                {filteredTodos.length === 0 ? (
                  <Tr>
                    <Td colSpan={7} textAlign="center">No todos found!</Td>
                  </Tr>
                ) : (
                  paginatedTodos.map((todo, idx) => {
                    const globalIdx = (page - 1) * itemsPerPage + idx;
                    return (
                      <Tr key={globalIdx}>
                        <Td>{globalIdx + 1}</Td>
                        <Td>{todo.item}</Td>
                        <Td>{todo.created}</Td>
                        <Td>{todo.target}</Td>
                        <Td>{todo.status}</Td>
                        <Td>{todo.reason || '-'}</Td>
                        <Td>
                          <Menu placement="bottom">
                            <MenuButton as={IconButton} icon={<FiMoreHorizontal />} variant="outline" size="sm" aria-label="Actions" />
                            <MenuList>
                              <MenuItem
                                onClick={() => startTodo(globalIdx)}
                                isDisabled={todo.status !== 'Pending'}
                                _hover={{ bg: 'green.500', color: 'white' }}
                              >
                                Start
                              </MenuItem>
                              <MenuItem
                                onClick={() => resumeTodo(globalIdx)}
                                isDisabled={todo.status !== 'Blocked'}
                                _hover={{ bg: 'blue.500', color: 'white' }}
                              >
                                Resume
                              </MenuItem>
                              <MenuItem
                                onClick={() => markCompleted(globalIdx)}
                                isDisabled={todo.status === 'Pending' || todo.status === 'Completed'}
                               _hover={{ bg: 'yellow.500', color: 'white' }}
                              >
                                Completed
                              </MenuItem>
                              <MenuItem
                                onClick={() => openBlockModal(globalIdx)}
                                isDisabled={todo.status === 'Blocked' || todo.status === 'Completed'}
                                _hover={{ bg: 'orange.500', color: 'white' }}
                              >
                                Blocked
                              </MenuItem>
                              <MenuItem
                                onClick={() => removeTodo(globalIdx)}
                                _hover={{ bg: 'red.500', color: 'white' }}
                              >
                                Remove
                              </MenuItem>
                            </MenuList>
                          </Menu>
                        </Td>
                      </Tr>
                    );
                  })
                )}
              </Tbody>
            </Table>

            {/* Block Reason Modal */}
            <Modal isOpen={isOpen} onClose={onClose} isCentered>
              <ModalOverlay />
              <ModalContent>
                <ModalHeader>Enter Block Reason</ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                  <Textarea
                    value={blockReason}
                    onChange={e => {
                      if (e.target.value.length <= 100) setBlockReason(e.target.value);
                    }}
                    placeholder="Reason for blocking (max 100 characters)"
                    maxLength={100}
                  />
                  <Box mt={2} fontSize="sm" color="gray.500">
                    {blockReason.length}/100 characters
                  </Box>
                </ModalBody>
                <ModalFooter>
                  <Button colorScheme="orange" mr={3} onClick={handleBlock} isDisabled={!blockReason.trim()} size={'sm'}>
                    Block
                  </Button>
                  <Button onClick={onClose} size={'sm'} >Cancel</Button>
                </ModalFooter>
              </ModalContent>
            </Modal>

            {/* Pagination Controls */}
            <Box
              position="sticky"
              left={0}
              right={0}
              bottom={0}
              zIndex={1}
              bg="white"
              display="flex"
              justifyContent="center"
              alignItems="center"
              gap={2}
              p={2}
              borderRadius="md"
              boxShadow="sm"
              mt={5}
            >
              <Button size="sm" onClick={() => setPage(page - 1)} isDisabled={page === 1}>
                Prev
              </Button>
              <Box fontSize="sm">Page {page} of {totalPages || 1}</Box>
              <Button size="sm" onClick={() => setPage(page + 1)} isDisabled={page === totalPages || totalPages === 0}>
                Next
              </Button>
            </Box>
          </Box>
        </Box>
    </Box>
  );
}

export default App;
