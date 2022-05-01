<template>
  <div class="list-container">
    <vab-query-form>
      <el-form
        ref="form"
        :model="queryForm"
        :inline="true"
        @submit.native.prevent
      >
        <el-form-item>
          <el-select v-model="queryForm.type" placeholder="类别筛选">
            <el-option label="项目大事记" value="1"></el-option>
            <el-option label="房屋节点" value="2"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-select
            v-model.trim="queryForm.statusList"
            multiple
            collapse-tags
            :style="{ width: '100%' }"
            placeholder="请选择审核状态"
            clearable
          >
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button
            icon="el-icon-search"
            type="primary"
            native-type="submit"
            @click="handleQuery"
          >
            查询
          </el-button>
        </el-form-item>
      </el-form>
    </vab-query-form>
    <el-table
      ref="tableSort"
      v-loading="listLoading"
      :data="list"
      :element-loading-text="elementLoadingText"
      :height="height"
    >
      <el-table-column
        show-overflow-tooltip
        prop="faultName"
        label="问题名称"
        width="100"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="地产或房产ID"
        prop="estateId"
        width="120"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="问题描述"
        prop="issuesDesc"
        width="120"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="审核状态"
        prop="eventStatus"
        :formatter="formatterType"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="发现时间"
        prop="startTime"
        width="100"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="预计处理时间"
        prop="estimatedProcessingTime"
        width="100"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="处理人"
        prop="handlerUserId"
        width="100"
      ></el-table-column>
      <el-table-column show-overflow-tooltip label="操作" width="200">
        <template #default="{ row }">
          <el-button type="primary" size="mini" @click="handlePass(row)">
            通 过
          </el-button>
          <el-button type="danger" size="mini" @click="handleRefuse(row)">
            不通过
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- <el-pagination
      :background="background"
      :current-page="queryForm.pageNum"
      :layout="layout"
      :page-size="queryForm.pageSize"
      :total="total"
      @current-change="handleCurrentChange"
      @size-change="handleSizeChange"
    ></el-pagination> -->
  </div>
</template>
<script>
  import { getEventList, modSingleItem } from '@/api/houseNode'
  import _ from 'lodash'
  export default {
    name: 'Progress',
    data() {
      return {
        options: [
          {
            value: 1,
            label: '待上传',
          },
          {
            value: 2,
            label: '未审核',
          },
          {
            value: 3,
            label: '已通过',
          },
          {
            value: 4,
            label: '未通过',
          },
        ],
        list: [],
        listLoading: true,
        layout: 'total, sizes, prev, pager, next, jumper',
        total: 0,
        background: true,
        elementLoadingText: '正在加载...',
        queryForm: {
          // pageNum: 1,
          // pageSize: 10,
          // queryBean: {
          //   type: '房屋节点',
          //
          // },
          type: '项目大事记',
          statusList: [4, 1, 2, 3],
        },
      }
    },
    computed: {
      height() {
        return this.$baseTableHeight()
      },
    },
    created() {
      this.fetchData()
    },
    mounted() {},
    methods: {
      formatterType(row) {
        let type = row.eventStatus
        switch (type) {
          case 1:
            return '待上传'
          case 2:
            return '未审核'
          case 3:
            return '已通过'
          case 4:
            return '未通过'
        }
      },
      async handlePass(row) {
        let temp = {
          eventId: row.eventId,
          eventStatus: 3,
        }
        const { data } = await modSingleItem(temp)
        this.fetchData()
      },
      async handleRefuse(row) {
        let temp = {
          eventId: row.eventId,
          eventStatus: 4,
        }
        const { data } = await modSingleItem(temp)
        this.fetchData()
      },
      // handleSizeChange(val) {
      //   this.queryForm.pageSize = val
      //   this.fetchData()
      // },
      // handleCurrentChange(val) {
      //   this.queryForm.pageNum = val
      //   this.fetchData()
      // },
      handleQuery() {
        // this.queryForm.pageNum = 1
        this.fetchData()
      },
      async fetchData() {
        let temp = _.cloneDeep(this.queryForm)
        if (this.queryForm.type == '项目大事记') {
          temp.type = 1
        } else {
          temp.type = Number(this.queryForm.type)
        }
        this.listLoading = true
        temp.rootPartId = '-1'
        const { data } = await getEventList(temp)
        const { body } = data
        console.log(body.data)
        this.list = body.data
        // data.forEach((item, index) => {})
        // this.total = body.totalSize
        this.$baseNotify('进度数据获取完毕！', '成功', 'success', 'top-right')
        setTimeout(() => {
          this.listLoading = false
        }, 500)
      },
    },
  }
</script>
