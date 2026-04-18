import { DragDropContext } from '@hello-pangea/dnd';
import Column from '../Column/Column';
import { COLUMNS, resolveCategories, getPrimaryColumn } from '../../utils/categories';
import { updateMailCategory } from '../../services/api';
import './Board.css';

const Board = ({ grouped, accessToken, onReload }) => {
  const handleDragEnd = async (result) => {
    const { destination, source, draggableId } = result;

    if (!destination || destination.droppableId === source.droppableId) return;

    const sourceColumn = source.droppableId;
    const destColumn   = destination.droppableId;

    // Find the mail being moved
    const mail = (grouped[sourceColumn] || []).find((m) => m.id === draggableId);
    if (!mail) return;

    const newCategories = resolveCategories(mail.categories, destColumn);

    try {
      await updateMailCategory(accessToken, mail.id, {
        categories: newCategories,
        subject:    mail.subject,
        fromState:  getPrimaryColumn(mail.categories),
      });
      onReload();
    } catch (err) {
      console.error('Failed to update category:', err);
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
