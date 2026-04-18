import { DragDropContext } from '@hello-pangea/dnd';
import Column from '../Column/Column';
import { COLUMNS, resolveCategories, getPrimaryColumn } from '../../utils/categories';
import { updateCategories } from '../../services/outlookRest';
import './Board.css';

const Board = ({ grouped, onReload }) => {
  const handleDragEnd = async ({ destination, source, draggableId }) => {
    if (!destination || destination.droppableId === source.droppableId) return;

    const mail = (grouped[source.droppableId] || []).find((m) => m.Id === draggableId);
    if (!mail) return;

    const newCategories = resolveCategories(mail.Categories, destination.droppableId);

    try {
      await updateCategories(mail.Id, newCategories);
      onReload();
    } catch (err) {
      console.error('Error updating categories:', err);
    }
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="board">
        {COLUMNS.map(({ id, label }) => (
          <Column
            key={id}
            columnId={id}
            label={label}
            mails={grouped[id] || []}
          />
        ))}
      </div>
    </DragDropContext>
  );
};

export default Board;
