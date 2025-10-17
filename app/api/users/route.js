import { NextResponse } from 'next/server';
import connectDB from '../../../lib/mongo';
import User from '../../../modals/User.js';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, age, sex, disease, address } = body; // ✅ include address

    await connectDB();
    const user = await User.create({ name, email, age, sex, disease, address }); // ✅ save address

    return NextResponse.json({ success: true, data: user }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id) {
      const user = await User.findById(id);
      return NextResponse.json({ success: !!user, data: user ? [user] : [] });
    }

    const users = await User.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: users });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message });
  }
}

export async function DELETE(request) {
  try {
    await connectDB();
    const { id } = await request.json();
    const deletedUser = await User.findByIdAndDelete(id);
    return NextResponse.json({
      success: !!deletedUser,
      message: deletedUser ? 'Deleted!' : 'Not found',
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message });
  }
}

export async function PUT(request) {
  try {
    await connectDB();
    const { id, name, email, age, sex, disease, address } = await request.json(); // ✅ include address
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { name, email, age, sex, disease, address }, // ✅ update address
      { new: true }
    );
    return NextResponse.json({ success: !!updatedUser, data: updatedUser });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message });
  }
}
