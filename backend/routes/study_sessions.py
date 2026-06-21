from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models.database import get_db
from datetime import datetime
from bson import ObjectId

study_sessions_bp = Blueprint('study_sessions', __name__, url_prefix='/api/study-sessions')

@study_sessions_bp.route('/', methods=['GET'])
@jwt_required()
def get_sessions():
    """Get all study sessions for user"""
    try:
        user_id = get_jwt_identity()
        db = get_db().db
        
        sessions = list(db.study_sessions.find({'user_id': user_id}).sort('date', 1))
        
        # Serialize sessions
        for session in sessions:
            session['id'] = str(session['_id'])
            del session['_id']
            if 'created_at' in session:
                session['created_at'] = session['created_at'].isoformat()
            if 'updated_at' in session:
                session['updated_at'] = session['updated_at'].isoformat()
            if 'completedAt' in session and isinstance(session['completedAt'], datetime):
                session['completedAt'] = session['completedAt'].isoformat()
        
        return jsonify({'sessions': sessions}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@study_sessions_bp.route('/', methods=['POST'])
@jwt_required()
def create_session():
    """Create a new study session"""
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        required_fields = ['title', 'date', 'type']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'{field} is required'}), 400
        
        db = get_db().db
        
        session_data = {
            'user_id': user_id,
            'title': data['title'],
            'description': data.get('description', ''),
            'date': data['date'],
            'startTime': data.get('startTime', '09:00'),
            'duration': data.get('duration', 60),
            'type': data['type'],
            'topics': data.get('topics', []),
            'completed': data.get('completed', False),
            'completedAt': data.get('completedAt'),
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow()
        }
        
        result = db.study_sessions.insert_one(session_data)
        session_data['id'] = str(result.inserted_id)
        del session_data['_id']
        
        return jsonify({
            'message': 'Session created successfully',
            'session': session_data
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@study_sessions_bp.route('/<session_id>', methods=['PUT'])
@jwt_required()
def update_session(session_id):
    """Update a study session"""
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        db = get_db().db
        
        update_data = {}
        allowed_fields = ['title', 'description', 'date', 'startTime', 'duration', 'type', 'topics', 'completed', 'completedAt']
        for field in allowed_fields:
            if field in data:
                update_data[field] = data[field]
        
        if not update_data:
            return jsonify({'error': 'No fields to update'}), 400
        
        update_data['updated_at'] = datetime.utcnow()
        
        result = db.study_sessions.update_one(
            {'_id': ObjectId(session_id), 'user_id': user_id},
            {'$set': update_data}
        )
        
        if result.modified_count > 0:
            return jsonify({'message': 'Session updated successfully'}), 200
        else:
            return jsonify({'error': 'Session not found'}), 404
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@study_sessions_bp.route('/<session_id>', methods=['DELETE'])
@jwt_required()
def delete_session(session_id):
    """Delete a study session"""
    try:
        user_id = get_jwt_identity()
        db = get_db().db
        
        result = db.study_sessions.delete_one({
            '_id': ObjectId(session_id),
            'user_id': user_id
        })
        
        if result.deleted_count > 0:
            return jsonify({'message': 'Session deleted successfully'}), 200
        else:
            return jsonify({'error': 'Session not found'}), 404
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
