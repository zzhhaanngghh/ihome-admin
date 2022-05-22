<template>
  <el-dialog
    :title="title"
    :visible.sync="dialogFormVisible"
    width="800px"
    @close="close"
  >
    <el-descriptions
      ref="form"
      class="margin-top"
      title="审核详情"
      :column="1"
      border
      :model="form"
    >
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-picture-outline"></i>
          公司介绍
        </template>
        <div v-if="form.imgs != null">
          <el-row :gutter="50">
            <div v-for="(img, i) in form.imgs.split(',')" :key="i">
              <el-col :span="8">
                <el-image
                  style="width: 100px; height: 100px"
                  :src="transfer(img)"
                  :preview-src-list="[transfer(img)]"
                ></el-image>
              </el-col>
            </div>
          </el-row>
        </div>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-chat-line-square"></i>
          介绍描述
        </template>
        <el-tag size="small">{{ form.companyDes }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-picture-outline"></i>
          楼盘信息
        </template>
        <div v-if="form.imgs != null">
          <el-row :gutter="50">
            <div v-for="(img, i) in form.imgs1.split(',')" :key="i">
              <el-col :span="8">
                <el-image
                  style="width: 100px; height: 100px"
                  :src="transfer(img)"
                  :preview-src-list="[transfer(img)]"
                ></el-image>
              </el-col>
            </div>
          </el-row>
        </div>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-chat-line-square"></i>
          楼盘描述
        </template>
        <el-tag size="small">{{ form.estateDes }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-picture-outline"></i>
          公司动态
        </template>
        <div v-if="form.imgs != null">
          <el-row :gutter="50">
            <div v-for="(img, i) in form.imgs2.split(',')" :key="i">
              <el-col :span="8">
                <el-image
                  style="width: 100px; height: 100px"
                  :src="transfer(img)"
                  :preview-src-list="[transfer(img)]"
                ></el-image>
              </el-col>
            </div>
          </el-row>
        </div>
      </el-descriptions-item>
      <el-descriptions-item>
        <template slot="label">
          <i class="el-icon-chat-line-square"></i>
          动态描述
        </template>
        <el-tag size="small">{{ form.newsDes }}</el-tag>
      </el-descriptions-item>
    </el-descriptions>
  </el-dialog>
</template>

<script>
  import { showDeveloperInfo } from '@/api/user'
  import _net from '../../../config/net.config'

  import _ from 'lodash'
  export default {
    name: 'ShowCompany',
    data() {
      return {
        form: {},
        title: '',
        dialogFormVisible: false,
      }
    },
    computed: {
      transfer(id) {
        return function (id) {
          console.log(_net.baseURL)
          // let base = 'https://note.zjut.club'
          let base = _net.baseURL
          return base + '/file/download?fileId=' + id
        }
      },
    },
    methods: {
      transferData(value) {
        if (typeof value != undefined) {
          let xx = value.slice(1, value.length)
          let _string = xx.toString()
          let _result = _string.replaceAll(',', '-')
          return _result
        }
      },
      async showEdit(row) {
        const { data } = await showDeveloperInfo(row.userId)
        if (data.status == 0) {
          this.form = JSON.parse(row)
          this.dialogFormVisible = true
          this.form = JSON.parse(data.body.companyDes)
        } else {
          this.$baseMessage(data.message, 'error')
        }
      },
      close() {
        this.dialogFormVisible = false
        // this.$emit('fetch-data')
      },
    },
  }
</script>
