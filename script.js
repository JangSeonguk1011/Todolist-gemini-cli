document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoTitleInput = document.getElementById('todo-title');
    const todoContentInput = document.getElementById('todo-content');
    const todoList = document.getElementById('todo-list');

    // 로컬 스토리지에서 Todo 목록을 가져오는 함수
    const getTodos = () => {
        const todos = localStorage.getItem('todos');
        return todos ? JSON.parse(todos) : [];
    };

    // Todo 목록을 로컬 스토리지에 저장하는 함수
    const saveTodos = (todos) => {
        localStorage.setItem('todos', JSON.stringify(todos));
    };

    // Todo 항목을 삭제하는 함수
    const deleteTodo = (id) => {
        let todos = getTodos();
        todos = todos.filter(todo => todo.id !== id);
        saveTodos(todos);
        renderTodos();
    };

    // Todo 목록을 화면에 렌더링하는 함수
    const renderTodos = () => {
        const todos = getTodos();
        todoList.innerHTML = ''; // 목록을 비웁니다.

        todos.forEach(todo => {
            const li = document.createElement('li');
            
            const titleSpan = document.createElement('span');
            titleSpan.textContent = todo.title;
            titleSpan.classList.add('todo-title'); // 스타일링을 위한 클래스 추가
            
            // 제목 클릭 시 상세 내용을 alert로 표시
            titleSpan.addEventListener('click', () => {
                if (todo.content && todo.content.trim() !== '') {
                    alert(`[${todo.title}] 상세 내용:\n\n${todo.content}`);
                } else {
                    alert('상세 내용이 없습니다.');
                }
            });
            
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = '삭제';
            deleteBtn.classList.add('delete-btn');
            deleteBtn.addEventListener('click', () => {
                deleteTodo(todo.id);
            });
            
            li.appendChild(titleSpan);
            li.appendChild(deleteBtn);
            todoList.appendChild(li);
        });
    };

    // 폼 제출 이벤트 처리
    todoForm.addEventListener('submit', (e) => {
        e.preventDefault(); // 폼의 기본 제출 동작을 막습니다.

        const title = todoTitleInput.value.trim();
        const content = todoContentInput.value.trim();

        if (title === '') {
            alert('제목을 입력해주세요.');
            return;
        }

        const todos = getTodos();
        const newTodo = {
            id: Date.now(), // 고유한 ID로 현재 시간을 사용
            title: title,
            content: content
        };

        todos.push(newTodo);
        saveTodos(todos);

        // 입력 필드 초기화
        todoTitleInput.value = '';
        todoContentInput.value = '';

        renderTodos(); // 목록을 다시 렌더링
    });

    // 페이지 로드 시 Todo 목록을 렌더링
    renderTodos();
});
